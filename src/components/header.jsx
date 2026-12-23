"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import Logo from "./logo";
import { useUI } from "./providers";

const isActive = (href, path) =>
  href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);

export default function Header() {
  const path = usePathname();
  const { openLearning } = useUI();
  const [menu, setMenu] = useState(false);
  const toggle = useRef(null);

  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <header className="site-header">
      <div className="wrap">
        <Logo />
        <nav id="site-nav" className={menu ? "open" : ""} aria-label="Main">
          {navLinks.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href, path) ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="btn quiet learning"
          onClick={() => {
            setMenu(false);
            openLearning();
          }}
        >
          <BookOpen aria-hidden="true" /> My learning
        </button>
        <button
          ref={toggle}
          type="button"
          className="icon-btn menu-toggle"
          aria-label="Menu"
          aria-expanded={menu}
          aria-controls="site-nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
