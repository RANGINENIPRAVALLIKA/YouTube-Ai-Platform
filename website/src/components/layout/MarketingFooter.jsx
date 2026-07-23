import { Link } from "react-router-dom";
import { Play, GitFork as Github, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../../config/site.config.js";

export default function MarketingFooter() {
  const year = new Date().getFullYear();

  const sections = [
    {
      title: "Product",
      links: [
        { label: "Features", to: "/features" },
        { label: "Interactive Demo", to: "/demo" },
        { label: "Technology", to: "/technology" },
        { label: "Documentation", to: "/docs" },
      ],
    },
    {
      title: "Platform",
      links: [
        { label: "Dashboard", href: siteConfig.appRoutes.dashboard },
        { label: "Import Video", href: siteConfig.appRoutes.importVideo },
        { label: "AI Chat", href: siteConfig.appRoutes.chat },
        { label: "Analytics", href: siteConfig.appRoutes.analytics },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Login", href: siteConfig.appRoutes.login },
        { label: "Register", href: siteConfig.appRoutes.register },
        { label: "Profile", href: siteConfig.appRoutes.profile },
        { label: "Settings", href: siteConfig.appRoutes.settings },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-border/50 bg-background/50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-accent shadow-glow">
                <Play className="h-4.5 w-4.5 fill-white text-white" strokeWidth={1.5} />
              </div>
              <span className="text-base font-bold tracking-tight">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-foreground/50">
              An AI-powered multilingual YouTube learning platform that transforms videos into interactive learning experiences.
            </p>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              View on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-foreground">{section.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className="text-sm text-foreground/50 transition-colors hover:text-foreground">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="text-sm text-foreground/50 transition-colors hover:text-foreground">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 sm:flex-row">
          <p className="text-xs text-foreground/40">
            © {year} {siteConfig.name}. Built by {siteConfig.developer}, {siteConfig.university}.
          </p>
          <p className="text-xs text-foreground/40">
            Powered by React, Spring Boot, PostgreSQL & Google Gemini
          </p>
        </div>
      </div>
    </footer>
  );
}
