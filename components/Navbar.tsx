"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t, tr, mounted } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isTamil = mounted && language === "ta";

  const navLinks = [
    { href: "/", label: "Home", labelTamil: "முகப்பு" },
    { href: "/bible", label: "Bible", labelTamil: "வேதாகமம்" },
    { href: "/assistant", label: "AI Assistant", labelTamil: "AI உதவியாளர்" },
    { href: "/search", label: "Search", labelTamil: "தேடல்" },
    { href: "/study", label: "Study", labelTamil: "படிப்பு" },
    { href: "/about", label: "About", labelTamil: "பற்றி" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  // Close mobile menu on outside click/touch (supports both touchstart and mousedown)
  useEffect(() => {
    function handleOutsideInteraction(event: MouseEvent | TouchEvent) {
      if (!mobileMenuOpen) return;
      const target = event.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("touchstart", handleOutsideInteraction, { passive: true });
    document.addEventListener("mousedown", handleOutsideInteraction);
    return () => {
      document.removeEventListener("touchstart", handleOutsideInteraction);
      document.removeEventListener("mousedown", handleOutsideInteraction);
    };
  }, [mobileMenuOpen]);

  // Brand title and subtitle according to strict single-language mode
  const brandTitle = isTamil ? SITE_CONFIG.nameTamil : SITE_CONFIG.name;
  const brandSubtitle = isTamil ? SITE_CONFIG.taglineTamil : SITE_CONFIG.tagline;

  return (
    <header className="sticky top-0 z-40 bg-[#0a1128] border-b border-[#d4af37]/40 shadow-lg">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand (Strict single language) */}
          <div className="flex items-center min-w-0 pr-2">
            <Link
              href="/"
              className="flex items-center space-x-2.5 sm:space-x-3.5 group min-w-0"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#d4af37] via-[#f1d789] to-[#b79227] text-[#0a1128] flex items-center justify-center font-serif font-black text-xl sm:text-2xl shadow-md group-hover:scale-105 transition-transform shrink-0">
                ✝
              </div>
              <div className="min-w-0">
                <span className="block text-sm sm:text-lg lg:text-xl font-extrabold tracking-tight text-[#fdfcf9] group-hover:text-[#d4af37] transition-colors truncate">
                  {brandTitle}
                </span>
                <span className="block text-[10px] sm:text-xs font-semibold text-[#d4af37] tracking-wider truncate">
                  {brandSubtitle}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-5 lg:space-x-7">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs lg:text-sm font-semibold transition-all relative py-1 ${
                    active
                      ? "text-[#d4af37]"
                      : "text-[#f3ede0]/80 hover:text-[#d4af37]"
                  }`}
                >
                  <span>{isTamil ? link.labelTamil : link.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action & Language Switcher (Desktop) */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            <div className="flex items-center rounded-full bg-[#0f1c3f] p-1 border border-[#d4af37]/40 shadow-inner">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  !isTamil
                    ? "bg-[#d4af37] text-[#0a1128] shadow-xs font-bold"
                    : "text-[#f3ede0]/80 hover:text-white"
                }`}
                aria-label="Switch interface language to English"
                aria-pressed={!isTamil}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("ta")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isTamil
                    ? "bg-[#d4af37] text-[#0a1128] shadow-xs font-bold"
                    : "text-[#f3ede0]/80 hover:text-white"
                }`}
                aria-label="Switch interface language to Tamil"
                aria-pressed={isTamil}
              >
                தமிழ்
              </button>
            </div>

            <Link
              href="/bible/GEN/1"
              className="px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase rounded-lg bg-[#d4af37] text-[#0a1128] hover:bg-[#e8c76b] transition-all shadow-md hover:shadow-lg flex items-center space-x-1"
            >
              <span>{isTamil ? "வேத வாசிப்பு" : "Read Bible"}</span>
              <svg className="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Mobile Navigation Controls */}
          <div className="flex md:hidden items-center space-x-2 shrink-0">
            {/* Mobile Language Switcher */}
            <div className="flex items-center rounded-lg bg-[#0f1c3f] p-0.5 border border-[#d4af37]/40 shadow-inner">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`min-h-[44px] min-w-[36px] px-2 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer flex items-center justify-center ${
                  !isTamil
                    ? "bg-[#d4af37] text-[#0a1128] shadow-xs font-bold"
                    : "text-[#f3ede0]/75 hover:text-white"
                }`}
                aria-label="Switch to English"
                aria-pressed={!isTamil}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("ta")}
                className={`min-h-[44px] min-w-[36px] px-2 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer flex items-center justify-center ${
                  isTamil
                    ? "bg-[#d4af37] text-[#0a1128] shadow-xs font-bold"
                    : "text-[#f3ede0]/75 hover:text-white"
                }`}
                aria-label="Switch to Tamil"
                aria-pressed={isTamil}
              >
                தமிழ்
              </button>
            </div>

            {/* Hamburger Button */}
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] p-2 rounded-xl text-[#d4af37] hover:text-white hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center cursor-pointer border border-[#d4af37]/30"
              aria-label={isTamil ? "மெனு திற/மூடு" : "Toggle navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          ref={menuRef}
          id="mobile-nav-menu"
          role="navigation"
          aria-label={isTamil ? "மொபைல் வழிசெலுத்தல்" : "Mobile Navigation"}
          className="relative z-50 md:hidden bg-[#0a1128] border-b border-[#d4af37]/40 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#d4af37] text-[#0a1128] font-bold shadow-md"
                    : "text-[#fdfcf9] hover:bg-white/10 hover:text-[#d4af37]"
                }`}
              >
                <span>{isTamil ? link.labelTamil : link.label}</span>
              </Link>
            );
          })}

          <div className="pt-2 border-t border-[#d4af37]/25">
            <Link
              href="/bible/GEN/1"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#e8c76b] text-[#0a1128] font-bold text-sm shadow-md"
            >
              <span>{isTamil ? "வேத வாசிப்பைத் தொடங்குக" : "Start Reading Bible"}</span>
              <svg className="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
