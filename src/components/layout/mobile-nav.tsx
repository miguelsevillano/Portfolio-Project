"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { navigation } from "@/constants/navigation";
import { siteConfig } from "@/constants/site-config";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";

interface MobileNavProps {
  pathname: string;
}

export function MobileNav({ pathname }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger button */}
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary md:hidden"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Panel */}
          <nav
            className="fixed top-16 right-0 bottom-0 left-0 z-50 flex flex-col bg-background/95 backdrop-blur-xl md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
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
                      "rounded-lg px-4 py-3 text-base font-medium transition-colors",
                      isActive
                        ? "bg-emerald-muted text-emerald"
                        : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
                    )}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Social links */}
            <div className="mt-auto border-t border-border-subtle px-6 py-6">
              <div className="flex items-center gap-4">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-hover text-text-muted transition-colors hover:text-text-primary"
                  aria-label="GitHub profile"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-hover text-text-muted transition-colors hover:text-text-primary"
                  aria-label="LinkedIn profile"
                >
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
