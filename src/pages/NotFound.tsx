import Button from "@/components/Button";
import Pallet from "@/components/Pallet";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFound({ title = "Este palé no está en su sitio" }: { title?: string }) {
  usePageTitle(`${title} · TuCarretillero`);

  return (
    <div className="wrap flex min-h-[100svh] flex-col items-start justify-center pb-28 pt-28">
      <p aria-hidden className="set-down font-load text-[clamp(6rem,24vw,15rem)] leading-[0.8] tracking-[-0.04em]">
        404
        <Pallet />
      </p>
      <h1 className="subtitle mt-10">{title}</h1>
      <p className="mb-8 mt-4 max-w-[46ch] text-lg leading-relaxed text-soft">
        Puede que el enlace sea antiguo o esté mal escrito. Los cursos siguen en su balda.
      </p>
      <Button to="/cursos">Ver todos los cursos</Button>
    </div>
  );
}
