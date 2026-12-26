import Button from "@/components/Button";
import Icon from "@/components/Icon";
import Pallet from "@/components/Pallet";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsapp } from "@/data/company";
import { useLift } from "@/hooks/useLift";

export default function Hero() {
  const { height, move, rig } = useLift();

  return (
    <section className="hero">
      <div className="hero-stage" {...rig}>
        <div aria-hidden className="hero-floor" />
        <div aria-hidden className="hero-post" />
        <h1 aria-label="Carretillero en un día por 50 €">
          <span className="shelf">Carretillero<i className="beam" /></span>
          <span className="shelf">en un día por<i className="beam" /></span>
          <i className="beam beam-price" />
          <span className="rig">
            <span className="rig-shadow" />
            <img src="/images/carretilla.webp" alt="" width={606} height={746} fetchPriority="high" className="rig-truck" />
            <span className="rig-lift">
              <img src="/images/horquilla.webp" alt="" width={68} height={388} className="rig-plate" />
              <i className="rig-fork" />
              <span className="rig-load">50&nbsp;€<Pallet /></span>
            </span>
          </span>
        </h1>
      </div>

      <div className="hero-side">
        <label className="lever">
          <span className="pr-2 text-[0.9375rem] font-semibold">Palanca<span className="sr-only"> de la carretilla: sube y baja el palé</span></span>
          <Icon name="down" />
          <input type="range" min={0} max={100} value={height} onChange={(event) => move(event.target.valueAsNumber)} />
          <Icon name="up" />
        </label>
        <p className="max-w-[38ch] text-balance text-[1.0625rem] leading-snug text-soft lg:text-xl lg:leading-relaxed">
          Teoría, prácticas con máquina y certificado. En Fuenlabrada, Getafe, Torrejón y Toledo.
        </p>
        <div className="flex items-center gap-2.5 lg:flex-wrap">
          <Button to="/#cursos" className="max-lg:flex-1">Ver cursos y precios</Button>
          <a
            href={whatsapp("Hola, quiero información sobre los cursos de carretillero.")}
            aria-label="Pedir información por WhatsApp"
            className="round"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
