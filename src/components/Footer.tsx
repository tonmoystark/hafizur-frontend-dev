const Footer = () => {
  return (
    <footer className="py-8 bg-[#12110f] border-t border-[#efe9de]/8 text-[#8a847a]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Hafizur Rahman
        </p>

        <nav aria-label="Footer" className="flex items-center gap-6 text-sm">
          <a
            href="#home"
            className="transition-colors duration-150 hover:text-[#efe9de]"
          >
            Home
          </a>
          <a
            href="#about"
            className="transition-colors duration-150 hover:text-[#efe9de]"
          >
            About
          </a>
          <a
            href="#projects"
            className="transition-colors duration-150 hover:text-[#efe9de]"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="transition-colors duration-150 hover:text-[#efe9de]"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
