export default function ContentPlaceholder({ children }: { children: React.ReactNode }) {
  return (
    <div className="content-placeholder p-6">
      <span className="inline-block bg-amber-300 text-amber-900 text-[0.7rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2">
        Content needed
      </span>
      <p className="text-sm">{children}</p>
    </div>
  );
}
