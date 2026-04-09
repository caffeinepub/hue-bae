import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { SiFacebook, SiInstagram, SiTiktok } from "react-icons/si";

const FOOTER_LINKS = {
  "Customer Care": [
    { label: "Customer Care", to: "/shop" },
    { label: "Shipping Info", to: "/shop" },
    { label: "Returns", to: "/shop" },
  ],
  About: [
    { label: "About Us", to: "/" },
    { label: "Our Story", to: "/" },
    { label: "Careers", to: "/" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-1.5 mb-3">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="font-display font-bold text-lg text-foreground">
                Hue<span className="text-primary">&</span>Bae
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your signature shine. Premium nail polish crafted for those who
              dare to stand out.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-primary transition-smooth"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-primary transition-smooth"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-muted-foreground hover:text-primary transition-smooth"
              >
                <SiTiktok className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-sm text-foreground mb-3">
              Join Our Newsletter
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Get first access to new collections and exclusive offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 min-w-0 px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
                aria-label="Email address for newsletter"
              />
              <button
                type="button"
                className="px-3 py-2 bg-accent text-accent-foreground rounded-md text-sm font-medium hover:opacity-90 transition-smooth"
                aria-label="Subscribe to newsletter"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {year} Hue&amp;Bae. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
