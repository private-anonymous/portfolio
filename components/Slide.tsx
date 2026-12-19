export default function Slide({ children }: { children: React.ReactNode }) {
  return (
    <section className="w-full h-full flex items-center justify-center px-5 md:px-24 bg-paper overflow-hidden">
      <div className="w-full max-w-6xl">{children}</div>
    </section>
  );
}
