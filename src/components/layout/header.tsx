"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navigation } from "@/constants/navigation";
import { siteConfig } from "@/constants/site-config";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { MobileNav } from "./mobile-nav";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border-subtle bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="section-container flex h-16 items-center justify-between lg:h-[72px]">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} — Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald/10 text-sm font-bold text-emerald transition-colors group-hover:bg-emerald/20">
            MS
          </span>
          <span className="text-sm font-semibold text-text-primary tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "nav-underline rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-emerald"
                    : "text-text-secondary hover:text-text-primary"
                )}
                data-active={isActive}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary"
            aria-label="GitHub profile"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary"
            aria-label="LinkedIn profile"
          >
            <LinkedinIcon size={18} />
          </a>
        </div>

        {/* Mobile Navigation */}
        <MobileNav pathname={pathname} />
      </div>
    </header>
  );
}
