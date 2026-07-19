"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["#work", "Work in motion"],
  ["#about", "About"],
  ["#capabilities", "Capabilities"],
  ["#quality", "Standards"],
  ["#customers", "Customers"],
  ["#contact", "Start a project"],
];

export function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);

  const close = () => {
    menuRef.current?.removeAttribute("open");
  };

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1181px)");
    const closeAtDesktop = () => {
      if (desktop.matches) close();
    };

    desktop.addEventListener("change", closeAtDesktop);
    const closeOutside = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", closeOutside);

    return () => {
      desktop.removeEventListener("change", closeAtDesktop);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  return (
    <details
      ref={menuRef}
      className="mobile-menu"
      onToggle={(event) => setOpen(event.currentTarget.open)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
          window.requestAnimationFrame(() => {
            menuRef.current?.querySelector<HTMLElement>("summary")?.focus();
          });
        }
      }}
    >
      <summary aria-label={`${open ? "Close" : "Open"} navigation menu`}>
        <span>Menu</span>
        <i aria-hidden="true" />
      </summary>
      <nav aria-label="Mobile navigation">
        {links.map(([href, label]) => (
          <a href={href} key={href} onClick={close}>
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
