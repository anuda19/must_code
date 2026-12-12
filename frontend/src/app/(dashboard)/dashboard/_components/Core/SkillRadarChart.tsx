"use client";

import { useState } from "react";
import type { DashboardData } from "@/actions/dashboard/dashboard-overview-action";

interface SkillRadarChartProps {
  skills: DashboardData["skills"];
}

export default function SkillRadarChart({ skills }: SkillRadarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const items = skills.filter((s) => s.score != null);
  const count = items.length;

  if (count < 3) return null;

  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 72;
  const rings = [0.33, 0.66, 1];

  const pointAt = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxRadius * ratio,
      y: cy + Math.sin(angle) * maxRadius * ratio,
    };
  };

  const vertices = items.map((item, idx) => {
    const ratio = Math.min(100, Math.max(0, item.score ?? 0)) / 100;
    return pointAt(idx, ratio);
  });

  const shapePath = `${vertices
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ")} Z`;

  const active = hoveredIndex != null ? items[hoveredIndex] : null;

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-full max-h-[210px] w-full max-w-[260px] overflow-visible"
        role="img"
        aria-label="Competency radar chart"
      >
        {rings.map((r) => {
          const d = `${items
            .map((_, i) => {
              const p = pointAt(i, r);
              return `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
            })
            .join(" ")} Z`;

          return (
            <path
              key={r}
              d={d}
              fill="none"
              stroke="var(--border)"
              strokeWidth={1}
              strokeDasharray={r < 1 ? "2 3" : undefined}
            />
          );
        })}

        {items.map((item, i) => {
          const outer = pointAt(i, 1);
          const labelPos = pointAt(i, 1.24);
          const isActive = hoveredIndex === i;

          return (
            <g key={item.key}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="var(--border)"
                strokeWidth={0.8}
              />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`text-[9px] font-semibold ${
                  isActive
                    ? "fill-[var(--accent)]"
                    : "fill-[var(--muted-foreground)]"
                }`}
              >
                {item.label.split(" ")[0]}
              </text>
            </g>
          );
        })}

        <path
          d={shapePath}
          fill="rgba(255, 106, 20, 0.18)"
          stroke="var(--accent)"
          strokeWidth={2}
        />

        {vertices.map((pt, i) => (
          <circle
            key={items[i].key}
            cx={pt.x}
            cy={pt.y}
            r={hoveredIndex === i ? 4.5 : 3}
            fill="var(--accent)"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="cursor-pointer transition-all duration-150"
          />
        ))}
      </svg>

      {active && (
        <div className="pointer-events-none absolute bottom-0 right-0 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[11px] text-[var(--porcelain-bright)]">
          <span className="text-[var(--muted-foreground)]">{active.label}: </span>
          <span className="font-bold text-[var(--accent)]">{active.score}</span>
        </div>
      )}
    </div>
  );
}