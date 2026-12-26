import type { ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import Icon from "@/components/Icon";
import WhatsAppIcon from "@/components/WhatsAppIcon";

/** Nombres enteros: Tailwind solo conserva las clases que lee escritas. */
const TONES = { ink: "btn btn-ink", white: "btn btn-white" };

interface ButtonProps {
  to?: LinkProps["to"];
  href?: string;
  onClick?: () => void;
  tone?: keyof typeof TONES;
  icon?: "arrow" | "phone" | "back" | "whatsapp";
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
}

/** Botón con el icono en su propio círculo. Con `to` o `href` es un enlace. */
export default function Button({ to, href, onClick, tone = "ink", icon = "arrow", className = "", children, ...label }: ButtonProps) {
  const classes = `${TONES[tone]} ${className}`;
  const inside = (
    <>
      <span>{children}</span>
      <span className="btn-dot">{icon === "whatsapp" ? <WhatsAppIcon /> : <Icon name={icon} />}</span>
    </>
  );
  if (to) return <Link to={to} className={classes} {...label}>{inside}</Link>;
  if (href) return <a href={href} className={classes} {...label}>{inside}</a>;
  return <button type="button" onClick={onClick} className={classes} {...label}>{inside}</button>;
}
