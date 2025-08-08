'use client';

import Link from "next/link";
import { usePathname } from "next/navigation"; // Keep usePathname for Next.js 13
import Image from "next/image";
import { navLinks } from "./headerlinks";
import { useEffect } from 'react';

export default function Header() {
  const pathname = usePathname(); // Get the current path

  const headerStyle: React.CSSProperties = pathname === "/" ? { position: "fixed" } : {};
  const headerStyleOp: React.CSSProperties = pathname !== "/" ? { backgroundColor: "rgb(255 255 255 / 100%)" } : {};

  useEffect(() => {
    const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle') as HTMLElement;

    function mobileNavToogle() {
      document.querySelector('body')?.classList.toggle('mobile-nav-active');
      mobileNavToggleBtn.classList.toggle('bi-list');
      mobileNavToggleBtn.classList.toggle('bi-x');
    }

    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

    document.querySelectorAll('#navmenu a').forEach(navmenu => {
      navmenu.addEventListener('click', () => {
        if (document.querySelector('.mobile-nav-active')) {
          mobileNavToogle();
        }
      });
    });

    // Dropdown toggle logic for mobile
    const dropdownToggles = document.querySelectorAll('.navmenu .toggle-dropdown');
    dropdownToggles.forEach((navmenu) => {
      navmenu.addEventListener('click', function (this: HTMLElement, e: Event) {
        e.preventDefault();
        const parentLi = this.closest('li'); // `this` is now correctly typed as HTMLElement
        const dropdownMenu = parentLi?.querySelector('ul'); // Target the dropdown `ul`

        if (parentLi && dropdownMenu) {
          parentLi.classList.toggle('active');
          dropdownMenu.classList.toggle('dropdown-active');
        }

        e.stopImmediatePropagation(); // Prevent the event from propagating
      });
    });

    return () => {
      mobileNavToggleBtn.removeEventListener('click', mobileNavToogle);
    };
  }, []);

  return (
    <header id="header" className="header d-flex align-items-center sticky-top" style={{ ...headerStyle, ...headerStyleOp }}>
      <div className="container-fluid container-xl position-relative d-flex align-items-center">
        <Link href="/" className="logo d-flex align-items-center me-auto" style={{ position: 'relative', objectFit: 'contain' }}>
          <Image 
            src={"/assets/img/logo/black-logo.png"} 
            alt="Venexus Global Capital" 
            width={100} 
            height={35} 
            style={{ maxHeight: 'max-content' }} 
          />
        </Link>

        <nav id="navmenu" className="navmenu">
          <ul>
            {navLinks.map((link, index) => (
              <li key={index} className={link.subLinks.length ? "dropdown" : ""}>
                <Link href={link.href} className={pathname === link.href ? 'active' : ''}>
                  <span>{link.label}</span>
                  {link.subLinks.length > 0 && <i className="bi bi-chevron-down toggle-dropdown"></i>}
                </Link>
                {link.subLinks.length > 0 && (
                  <ul>
                    {link.subLinks.map((subLink, subIndex) => (
                      <li key={subIndex}>
                        <Link href={subLink.href}>{subLink.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>

        <Link className="btn-getstarted" href="#about">Get Started</Link>
      </div>
    </header>
  );
}
