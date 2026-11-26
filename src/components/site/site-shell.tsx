import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock3,
  Facebook,
  Globe,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  Youtube,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { business, getDirectionsUrl, getWhatsAppNumber, isPageAvailable, isUsable } from "@/lib/business-site";
import { formatBusinessTime, isOpenAt } from "@/lib/business-hours";
import type { BusinessPageKey } from "@/lib/business-site";

const navItems = [
  { id: "home", to: "/" },
  { id: "about", to: "/about" },
  { id: "programs", to: "/programs" },
  { id: "membership", to: "/membership" },
  { id: "trainers", to: "/trainers" },
  { id: "gallery", to: "/gallery" },
  { id: "schedule", to: "/schedule" },
  { id: "transformations", to: "/transformations" },
  { id: "bmi", to: "/bmi" },
  { id: "faq", to: "/faq" },
  { id: "contact", to: "/contact" },
] as const satisfies ReadonlyArray<{ id: BusinessPageKey; to: string }>;

function visibleNavItems() {
  return navItems.filter((item) => item.id === "home" || isPageAvailable(item.id));
}

function SocialIcon({ label }: { label: string }) {
  const normalized = label.toLowerCase();
  if (normalized.includes("instagram")) return <Instagram aria-hidden="true" />;
  if (normalized.includes("facebook")) return <Facebook aria-hidden="true" />;
  if (normalized.includes("youtube")) return <Youtube aria-hidden="true" />;
  return <Globe aria-hidden="true" />;
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = visibleNavItems();

  return (
    <header className="site-header">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5 sm:px-6 lg:flex lg:gap-6 lg:px-8">
        <Link to="/" aria-label={business.name} className="flex min-w-0 items-center gap-2.5">
          <img src={business.logo} alt={`${business.name} logo`} className="h-12 w-12 shrink-0 object-contain" />
          <span className="min-w-0 truncate font-display text-xl font-bold leading-none text-foreground sm:text-2xl">
            {business.name}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto lg:flex">
          {links.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="shrink-0 px-2.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary data-[status=active]:text-primary"
            >
              {business.navigation[item.id]}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/contact">
              {business.ui.actions.joinNow}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? business.ui.actions.close : business.navigation.home}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-4 py-3 lg:hidden">
          <div className="mx-auto grid max-w-screen-2xl grid-cols-2 gap-1 sm:grid-cols-3">
            {links.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-sm px-3 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
              >
                {business.navigation[item.id]}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function OpenStatus() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const open = now ? isOpenAt(now, business.hours) : false;
  const label = now
    ? open
      ? business.ui.status.open
      : business.ui.status.closed
    : business.ui.status.checking;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-sm font-bold ${open ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}
      aria-live="polite"
    >
      <span className={`h-2 w-2 rounded-full ${open ? "bg-primary" : "bg-muted-foreground"}`} aria-hidden="true" />
      {label}
    </span>
  );
}

export function HoursList() {
  return (
    <ul className="divide-y divide-border">
      {business.hours.week.map((day) => (
        <li key={day.day} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-3 text-sm">
          <span className="font-semibold text-foreground">{day.day}</span>
          <span className="text-right text-muted-foreground">
            {day.closed ? business.ui.status.closed : `${formatBusinessTime(day.open)} – ${formatBusinessTime(day.close)}`}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function MapPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-sm border border-border bg-card">
      <iframe
        className={`map-frame ${compact ? "h-64" : ""}`}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(business.contact.address.label)}&output=embed`}
        title={`${business.name} map`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <p className="flex min-w-0 items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{business.contact.address.label}</span>
        </p>
        <Button asChild variant="outline" size="sm" className="shrink-0">
          <a href={getDirectionsUrl()} target="_blank" rel="noreferrer">
            {business.ui.actions.directions}
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  );
}

function SiteFooter() {
  const quickLinks = visibleNavItems().filter((item) => item.id !== "home");
  const socialLinks = business.socialLinks.filter((item) => isUsable(item.label) && isUsable(item.url));

  return (
    <footer className="border-t border-border bg-brand-ink text-primary-foreground">
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={business.logo} alt="" className="h-14 w-14 shrink-0 object-contain" />
            <span className="font-display text-2xl font-bold">{business.name}</span>
          </Link>
          {isUsable(business.tagline) && <p className="max-w-xs text-sm text-primary-foreground/75">{business.tagline}</p>}
          {socialLinks.length > 0 && (
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <Button key={social.label} asChild variant="outline" size="icon" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-brand-ink">
                  <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}>
                    <SocialIcon label={social.label} />
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-4 font-display text-xl font-bold">{business.ui.footer.quickLinks}</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-primary-foreground/75">
            {quickLinks.map((item) => (
              <li key={item.id}>
                <Link to={item.to} className="hover:text-primary-foreground">{business.navigation[item.id]}</Link>
              </li>
            ))}
            {isPageAvailable("privacy") && <li><Link to="/privacy" className="hover:text-primary-foreground">{business.navigation.privacy}</Link></li>}
            {isPageAvailable("terms") && <li><Link to="/terms" className="hover:text-primary-foreground">{business.navigation.terms}</Link></li>}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-display text-xl font-bold">{business.ui.footer.contact}</h2>
          <address className="space-y-3 text-sm not-italic text-primary-foreground/75">
            <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span>{business.contact.address.label}</span></p>
            <a className="flex items-center gap-2 hover:text-primary-foreground" href={`tel:${business.contact.phoneDigits}`}><Phone className="h-4 w-4" aria-hidden="true" />{business.contact.phone}</a>
            <a className="flex items-center gap-2 hover:text-primary-foreground" href={`https://wa.me/${getWhatsAppNumber()}`} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" aria-hidden="true" />{business.ui.actions.whatsapp}</a>
          </address>
        </div>

        <div>
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold"><Clock3 className="h-5 w-5" aria-hidden="true" />{business.ui.sections.hours}</h2>
          <HoursList />
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 px-4 py-4 text-center text-xs text-primary-foreground/65">
        © {new Date().getFullYear()} {business.name}. {business.ui.footer.copyright}
      </div>
    </footer>
  );
}

function MobileActionBar() {
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-border bg-background/95 p-2 backdrop-blur md:hidden">
      <Button asChild variant="ghost" size="sm" className="h-14 min-w-0 flex-col gap-1 px-1 text-xs">
        <a href={`tel:${business.contact.phoneDigits}`}><Phone aria-hidden="true" />{business.ui.actions.call}</a>
      </Button>
      <Button asChild variant="ghost" size="sm" className="h-14 min-w-0 flex-col gap-1 px-1 text-xs">
        <a href={`https://wa.me/${getWhatsAppNumber()}`} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" />{business.ui.actions.whatsapp}</a>
      </Button>
      <Button asChild variant="ghost" size="sm" className="h-14 min-w-0 flex-col gap-1 px-1 text-xs">
        <a href={getDirectionsUrl()} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" />{business.ui.actions.directions}</a>
      </Button>
    </nav>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame bg-background text-foreground">
      <SiteHeader />
      {children}
      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}