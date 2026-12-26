const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  plus: "M12 5v14M5 12h14",
  check: "M4.5 12.5l5 5 10-11",
  phone: "M8.6 4H5.2C4.5 4 4 4.6 4 5.3 4.5 13.5 10.5 19.5 18.7 20c.7 0 1.3-.5 1.3-1.2v-3.4l-4.3-1.5-1.9 1.9c-2.500-1.200-4.400-3.100-5.600-5.600l1.900-1.900L8.600 4Z",
};

/** Iconos de trazo fino, en línea. */
export default function Icon({ name, className = "size-5" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
