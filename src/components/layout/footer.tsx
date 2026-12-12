import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/constants/site-config";
import { navigation } from "@/constants/navigation";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-background">
      <div className="section-container py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald/10 text-sm font-bold text-emerald">
                MS
              </span>
              <span className="text-sm font-semibold text-text-primary tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-muted">
              Frontend Engineer & Future Application Security Engineer. Building
              secure, modern web applications with a focus on craftsmanship and
              continuous learning.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-text-muted">
              <MapPin size={14} />
              <span>{siteConfig.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-muted transition-colors hover:text-emerald"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary">Connect</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-emerald"
                >
                  <GithubIcon size={14} />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-emerald"
                >
                  <LinkedinIcon size={14} />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-emerald"
                >
                  <Mail size={14} />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row">
          <p className="text-xs text-text-muted">
            © {currentYear} {siteConfig.name}. Built with Next.js, TypeScript &
            Tailwind CSS.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald animate-pulse-glow" />
            <span className="text-xs font-medium text-emerald">
              {siteConfig.availability}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
