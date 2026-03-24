"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// --- Mega Menu Data Structure ---
const megaMenuData = [
  {
    category: "OPTIMIZE",
    items: [
      { name: "Compress IMAGE", href: "/compress-image", iconColor: "text-green-500 bg-green-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M12 12v9" /><path d="m8 17 4 4 4-4" /></svg> },
      { name: "PNG to WebP", href: "/png-to-webp", iconColor: "text-green-500 bg-green-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" /><line x1="21" y1="3" x2="14" y2="10" /><line x1="3" y1="21" x2="10" y2="14" /></svg> }
    ]
  },
  {
    category: "CREATE",
    items: [
      { name: "Photo editor", href: "/photo-editor", iconColor: "text-pink-500 bg-pink-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg> }
    ]
  },
  {
    category: "MODIFY",
    items: [
      { name: "Resize IMAGE", href: "/resize-image", iconColor: "text-sky-500 bg-sky-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8M9 9 3 3m6 6V4.2M9 9H4.2" /></svg> },
      { name: "Crop IMAGE", href: "/crop-image", iconColor: "text-sky-500 bg-sky-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2v14a2 2 0 0 0 2 2h14" /><path d="M18 22V8a2 2 0 0 0-2-2H2" /></svg> },
      { name: "Rotate IMAGE", href: "/rotate-image", iconColor: "text-sky-500 bg-sky-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg> },
      { name: "Flip IMAGE", href: "/flip-image", iconColor: "text-sky-500 bg-sky-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg> }
    ]
  },
  {
    category: "CONVERT",
    items: [
      { name: "Convert to JPG", href: "/convert-to-jpg", iconColor: "text-amber-500 bg-amber-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="m9 15 3-3 3 3" /><path d="M12 12v6" /></svg> },
      { name: "JPG to PNG", href: "/jpg-to-png", iconColor: "text-amber-500 bg-amber-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M12 18v-6" /><path d="m9 15 3-3 3 3" /></svg> },
      { name: "WebP to JPG", href: "/webp-to-jpg", iconColor: "text-amber-500 bg-amber-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg> },
      { name: "Image to PDF", href: "/image-to-pdf", iconColor: "text-red-500 bg-red-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg> },
      { name: "JPG to PDF", href: "/jpg-to-pdf", iconColor: "text-red-500 bg-red-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg> },
      { name: "PNG to PDF", href: "/png-to-pdf", iconColor: "text-red-500 bg-red-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg> },
      // { name: "PPT to PDF", href: "/ppt-to-pdf", iconColor: "text-red-500 bg-red-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg> }
    ]
  },
  {
    category: "SECURITY",
    items: [
      { name: "Watermark IMAGE", href: "/watermark-image", iconColor: "text-indigo-500 bg-indigo-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg> },
      { name: "Watermark Remover", href: "/watermark-remover", iconColor: "text-indigo-500 bg-indigo-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2.5 2v6h6M21.5 22v-6h-6" /><path d="M22 11.5A10 10 0 0 0 3.2 7.2M2 12.5a10 10 0 0 0 18.8 4.2" /></svg> },
      { name: "Blur face", href: "/blur-face", iconColor: "text-indigo-500 bg-indigo-50", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 11a3 3 0 1 0 6 0 3 3 0 0 0-6 0z" /><path d="M17.657 16.657L13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" /></svg> }
    ]
  }
];

const topLevelNav = [
  { name: "COMPRESS IMAGE", href: "/compress-image" },
  { name: "RESIZE IMAGE", href: "/resize-image" },
  { name: "CROP IMAGE", href: "/crop-image" },
  { name: "CONVERT TO JPG", href: "/convert-to-jpg" },
  { name: "PHOTO EDITOR", href: "/photo-editor" }
];

export default function Navbar() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dropdownLeft, setDropdownLeft] = useState("calc(50% - 500px)");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const updatePosition = () => {
      if (isMegaMenuOpen && dropdownRef.current) {
        const rect = dropdownRef.current.getBoundingClientRect();
        const windowWidth = document.documentElement.clientWidth;
        const menuWidth = 1000;

        let pxLeft = -menuWidth / 2 + rect.width / 2; // Perfect center offset

        const projectedLeft = rect.left + pxLeft;
        const projectedRight = projectedLeft + menuWidth;

        // Shift left to prevent right overflow
        if (projectedRight > windowWidth - 20) {
          pxLeft -= (projectedRight - (windowWidth - 20));
        }
        // Shift right to prevent left overflow
        else if (projectedLeft < 20) {
          pxLeft += (20 - projectedLeft);
        }

        setDropdownLeft(`${pxLeft}px`);
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [isMegaMenuOpen]);

  return (
    <nav className="w-full bg-white border-b border-slate-200 shadow-sm relative z-50">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="flex items-center h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mr-10 shrink-0">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-blue-600 text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></svg>
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">ImgToolkit</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-end gap-6 xl:gap-8 flex-1">
            {topLevelNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-bold tracking-wide hover:text-blue-600 transition-colors ${pathname === item.href ? "text-blue-600" : "text-slate-600"
                  }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Mega Menu Toggle */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                aria-expanded={isMegaMenuOpen}
                aria-controls="mega-menu"
                className={`flex items-center gap-1 text-sm font-bold tracking-wide transition-colors ${isMegaMenuOpen ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                  }`}
              >
                MORE TOOLS
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={`transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180" : ""}`}>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {/* Mega Menu Dropdown */}
              {isMegaMenuOpen && (
                <div
                  id="mega-menu"
                  style={{ left: dropdownLeft }}
                  className="absolute top-[calc(100%+20px)] w-[1000px] bg-[#fdfdfd] border border-slate-200 rounded-2xl shadow-xl p-8 animate-in fade-in slide-in-from-top-4 duration-200"
                >
                  <div className="grid grid-cols-5 gap-8">
                    {megaMenuData.map((col, idx) => (
                      <div key={idx} className="flex flex-col">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                          {col.category}
                        </h4>
                        <div className="flex flex-col space-y-2">
                          {col.items.map((item, itemIdx) => (
                            <Link
                              key={itemIdx}
                              href={item.href}
                              onClick={() => setIsMegaMenuOpen(false)}
                              className={`flex items-center gap-3 p-2 -mx-2 rounded-xl transition-all duration-200 group ${pathname === item.href ? "bg-blue-50/50 text-blue-600" : "hover:bg-slate-100 hover:scale-[1.02]"
                                }`}
                            >
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.iconColor}`}>
                                {item.icon}
                              </div>
                              <span className={`text-sm font-semibold transition-colors ${pathname === item.href ? "text-blue-700" : "text-slate-700 group-hover:text-blue-600"}`}>
                                {item.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden ml-auto p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              {isMobileMenuOpen ? (
                <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              ) : (
                <><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" /></>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden w-full bg-white border-t border-slate-100 px-4 py-4 max-h-[80vh] overflow-y-auto shadow-lg absolute">
          {topLevelNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block py-3 text-sm font-bold text-slate-700 hover:text-blue-600 border-b border-slate-50 last:border-0"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs font-bold text-slate-400 mb-4 tracking-widest uppercase">More Tools</p>
            {megaMenuData.map((col) => (
              <div key={col.category} className="mb-6">
                <p className="text-sm font-bold text-slate-800 mb-2">{col.category}</p>
                <div className="flex flex-col gap-1 pl-2 border-l-2 border-slate-100">
                  {col.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="py-2 text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className={`w-5 h-5 rounded flex items-center justify-center opacity-70 ${item.iconColor}`}>
                        <div className="scale-[0.6]">{item.icon}</div>
                      </div>
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
