"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SideRails from "@/components/SideRails";
import FloatingTools from "@/components/FloatingTools";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Work", "/work"],
  ["About", "/about"],
];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <SideRails />
      <FloatingTools />
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand-mark" aria-label="Sophia Kyla Magadan, home">
            <span className="brand-monogram">SK.</span>
            <span className="brand-caption">Sophia Kyla Magadan</span>
          </Link>
          <nav aria-label="Main navigation" className="main-nav">
            {links.map(([label, href]) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
                className={pathname === href || (href === "/work" && pathname.startsWith("/work/")) ? "nav-link active" : "nav-link"}>
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="header-cta">
            <span>Let’s talk</span><span aria-hidden="true">↗</span>
          </Link>
        </div>
        <nav aria-label="Mobile navigation" className="mobile-nav">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              className={pathname === href || (href === "/work" && pathname.startsWith("/work/")) ? "mobile-nav-link active" : "mobile-nav-link"}>
              {label}
            </Link>
          ))}
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className={pathname === "/contact" ? "mobile-nav-link active" : "mobile-nav-link"}>Contact</Link>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <p className="footer-name">Sophia Kyla Magadan</p>
            <p className="footer-role">AI Automation &amp; Workflow Specialist · Cebu, Philippines</p>
          </div>
          <nav aria-label="Footer navigation" className="footer-links">
            {[...links, ["Contact", "/contact"]].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <p className="footer-copyright">© {new Date().getFullYear()} Sophia Kyla Magadan</p>
        </div>
      </footer>
    </>
  );
}
