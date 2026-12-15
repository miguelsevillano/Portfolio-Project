import type { Metadata } from "next";
import { Mail, MapPin, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { PageHeader } from "@/components/layout/page-header";
import { GlassCard } from "@/components/shared/glass-card";
import { siteConfig } from "@/constants/site-config";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hire Miguel Sevillano for web & mobile development (React, Next.js, React Native) and application security audits (OWASP Top 10, Burp Suite).",
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "Miguel Sevillano",
    href: siteConfig.links.linkedin,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "miguelsevillano",
    href: siteConfig.links.github,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get In Touch"
        title="Contact"
        description="Let's discuss your project — secure web and mobile development, or an application security audit. I'll respond within one business day."
      />

      <div className="section-container pb-20">
        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          {/* Left: Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((item) => (
              <GlassCard key={item.label} className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-muted">
                    <item.icon size={18} className="text-emerald" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-text-muted">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={
                          item.href.startsWith("mailto") ? undefined : "_blank"
                        }
                        rel={
                          item.href.startsWith("mailto")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="text-sm font-semibold text-text-primary transition-colors hover:text-emerald"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-text-primary">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              </GlassCard>
            ))}

            {/* Availability */}
            <GlassCard className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-muted">
                  <CheckCircle size={18} className="text-emerald" />
                </div>
                <div>
                  <p className="text-xs font-medium text-text-muted">
                    Availability
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald animate-pulse-glow" />
                    <p className="text-sm font-semibold text-emerald">
                      {siteConfig.availability}
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right: Contact Form */}
          <GlassCard className="p-6 lg:p-8">
            <h2 className="text-lg font-bold text-text-primary">
              Send a Message
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Fill out the form below and I&apos;ll get back to you as soon as
              possible.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
