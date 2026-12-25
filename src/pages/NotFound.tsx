import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFound({ title = "Esta página no existe" }: { title?: string }) {
  usePageTitle(`${title} · TuCarretillero`);

  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20">
      <h1 className="title">{title}</h1>
      <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-soft">
        Puede que el enlace sea antiguo o esté mal escrito. Los cursos siguen en su sitio.
      </p>
      <Link to="/cursos" className="btn btn-ink mt-8">
        Ver todos los cursos
      </Link>
    </div>
  );
}
