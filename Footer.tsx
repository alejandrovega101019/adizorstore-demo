export function Footer() {
  return (
    <footer className="container py-10 text-sm text-gray-400">
      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p>© {new Date().getFullYear()} AdizeStore. Demo Next.js.</p>
        <p>Hecho con ♥ por vos + IA.</p>
      </div>
    </footer>
  );
}
