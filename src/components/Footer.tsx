// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="py-6 text-center border-t text-sm opacity-70">
      © {new Date().getFullYear()} Aman. Built with Next.js.
    </footer>
  );
}
