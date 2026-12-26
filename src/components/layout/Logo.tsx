import { company } from "@/data/company";

/** Una horquilla con su caja, y el nombre. */
export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 34 32" aria-hidden className="h-7 w-auto">
        <path d="M26 0h5v32h-5z" fill="currentColor" />
        <path d="M0 24h28v4H0z" fill="currentColor" />
        <path d="M4 6h17v15H4z" fill="#F57C14" />
      </svg>
      <span className="font-load text-[1.2rem] leading-none tracking-[-0.02em]">{company.name}</span>
    </span>
  );
}
