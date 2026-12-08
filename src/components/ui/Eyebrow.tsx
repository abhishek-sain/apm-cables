export default function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.14em] mb-3 ${
        light ? "text-red-200" : "text-apm-red"
      }`}
    >
      {children}
    </p>
  );
}
