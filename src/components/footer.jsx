import Link from "next/link";
import { catalog } from "@/lib/catalog";
import { contactEmail, navLinks } from "@/lib/site";
import Logo from "./logo";
import OpenButton from "./openButton";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <Logo />
          <p>Free lessons, a test after each one and a real project in every course.</p>
        </div>
        <nav aria-label="Courses" className="footer-courses">
          <h2>Courses</h2>
          <ul>
            {catalog.map((c) => (
              <li key={c.id}>
                <Link href={c.href}>{c.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <h2>Evolve</h2>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.name}</Link>
              </li>
            ))}
            <li>
              <OpenButton type="mentor" className="link">
                Become a mentor
              </OpenButton>
            </li>
            <li>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </li>
          </ul>
        </nav>
        <p className="legal">&copy; {new Date().getFullYear()} Evolve. All rights reserved.</p>
      </div>
    </footer>
  );
}
