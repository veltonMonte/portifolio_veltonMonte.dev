import { X } from "lucide-react";

export default function MobileMenu({ isMenuOpen, scrollToSection, setIsMenuOpen }: any) {
  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-center gap-10 text-xl uppercase tracking-widest animate-fadeIn">
      {["stack", "projects", "about", "contact"].map((id) => (
        <button key={id} onClick={() => scrollToSection(id)}>
          {id}
        </button>
      ))}

      <button
        onClick={() => setIsMenuOpen(false)}
        className="mt-8 text-white/40"
      >
        <X size={32} />
      </button>
    </div>
  );
}