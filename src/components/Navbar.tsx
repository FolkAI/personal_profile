import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 lg:px-8 py-6">
      <span className="text-xl font-bold tracking-tight text-navy-900">
        SA
      </span>
      <div className="hidden md:flex items-center gap-8 text-sm text-navy-900/70 font-medium flex-1 justify-center">
        <a href="#about" className="hover:text-navy-900 transition-colors">
          About
        </a>
        <a href="#work" className="hover:text-navy-900 transition-colors">
          Work
        </a>
        <a href="#projects" className="hover:text-navy-900 transition-colors">
          Projects
        </a>
        <a href="#writing" className="hover:text-navy-900 transition-colors">
          Writing
        </a>
        <a href="#travel" className="hover:text-navy-900 transition-colors">
          Travel
        </a>
        <a href="#contact" className="hover:text-navy-900 transition-colors">
          Contact
        </a>
      </div>
      <MobileMenu />
    </nav>
  );
}
