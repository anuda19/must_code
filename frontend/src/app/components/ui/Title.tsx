"use client";

import React from "react";

export type SectionTitleProps = {
  title: string;
  highlight?: string;
  as?: "h1" | "h2" | "h3" | "h4";
  align?: "left" | "center" | "right";
  className?: string;
};

const ALIGN_CLASSES: Record<NonNullable<SectionTitleProps["align"]>, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function SectionTitle({
  title,
  highlight,
  as: Tag = "h2",
  align = "left",
  className = "",
}: SectionTitleProps) {
  return (
    <Tag
      className={`text-3xl font-black uppercase leading-[0.98] tracking-[-0.03em] text-[var(--porcelain-bright)] sm:text-4xl lg:text-5xl ${ALIGN_CLASSES[align]} ${className}`}
    >
      {title}
      {highlight ? (
        <>
          {" "}
          <span className="text-[var(--accent)]">{highlight}</span>
        </>
      ) : null}
    </Tag>
  );
}

export default SectionTitle;