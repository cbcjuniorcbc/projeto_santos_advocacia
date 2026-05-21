"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { OFFICE } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Áreas de Atuação", href: "#areas" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800"
          : "bg-transparent"
      )}
    >
      <nav
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
        role="navigation"
        aria-label="Navegação principal"
      >
        {/* Logo */}
        <Link href="/" aria-label="Santos Advocacia Especializada — página inicial">
          <Image
            src="/images/logo-fundo-preto.png"
            alt="Santos Advocacia Especializada"
            width={160}
            height={40}
            className="h-10 w-auto dark:block hidden"
            priority
          />
          <Image
            src="/images/logo-dourado.png"
            alt="Santos Advocacia Especializada"
            width={160}
            height={40}
            className="h-10 w-auto dark:hidden block"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-300 hover:text-gold transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            className="p-2 rounded-full text-zinc-400 hover:text-gold transition-colors"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href={OFFICE.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm border border-gold text-gold hover:bg-gold hover:text-zinc-950 transition-all duration-150 rounded"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-zinc-400 hover:text-gold"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-950 border-t border-zinc-800 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-gold transition-colors py-3 border-b border-zinc-800 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={OFFICE.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 px-4 py-3 text-center border border-gold text-gold hover:bg-gold hover:text-zinc-950 transition-all rounded"
          >
            Falar pelo WhatsApp
          </a>
          <button
            onClick={toggle}
            className="mt-2 text-sm text-zinc-500 hover:text-gold transition-colors py-2"
          >
            {isDark ? "Modo Claro" : "Modo Escuro"}
          </button>
        </div>
      )}
    </header>
  );
}

function SunIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2M3 12H1m22 0h-2m-2.93-7.07-1.41 1.41M6.34 17.66l-1.41 1.41m12.73 0-1.41-1.41M6.34 6.34 4.93 4.93M12 7a5 5 0 1 1 0 10A5 5 0 0 1 12 7z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
