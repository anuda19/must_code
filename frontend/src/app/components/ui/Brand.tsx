import { Code2 } from "lucide-react";
import Link from "next/link";

interface BrandProps {
  href?: string;
}
const Brand = ({ href }: BrandProps) => {
  return (
    <Link
      href="/"
      aria-label="X Code home"
      className="group flex shrink-0 items-center gap-3 outline-none"
    >
      <span className="glass-panel relative flex size-10 items-center justify-center rounded-2xl transition-all duration-200 group-hover:-translate-y-0.5">
        <Code2
          className="size-5 text-[var(--accent)] transition-transform duration-200 group-hover:scale-110"
          strokeWidth={2.3}
        />
      </span>

      <span className="text-[21px] font-black tracking-tight text-[var(--porcelain-bright)] sm:text-[22px]">
        X<span className="text-[var(--accent)]">Code</span>
      </span>
    </Link>
  );
};

export default Brand;
