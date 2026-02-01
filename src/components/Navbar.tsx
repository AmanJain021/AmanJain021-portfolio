// src/components/Navbar.tsx
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b">
      <h1 className="font-semibold text-lg">Aman</h1>

      <div className="flex items-center gap-6">
        <a href="#projects" className="hover:underline">Projects</a>
        <a href="#skills" className="hover:underline">Skills</a>
        <a href="#contact" className="hover:underline">Contact</a>
        <ThemeToggle />
      </div>
    </nav>
  );
}
