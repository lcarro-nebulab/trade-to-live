export default function Footer() {
  return (
    <footer className="border-t border-[#111] bg-[#000000] py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-[#94a3b8] text-sm">
        <p>&copy; {new Date().getFullYear()} Trade To Live. Todos los derechos reservados.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#contacto" className="hover:text-[#00D2FF] transition-colors">Contacto</a>
          <a href="#" className="hover:text-[#00D2FF] transition-colors">Términos</a>
          <a href="#" className="hover:text-[#00D2FF] transition-colors">Privacidad</a>
        </div>
      </div>
    </footer>
  );
}
