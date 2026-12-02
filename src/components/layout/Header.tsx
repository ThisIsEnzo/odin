"use client";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";
import { primaryNavItems, bookNowItem } from "@/lib/nav-items";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHomepage = pathname === "/" || pathname === "/en" || pathname === "/ru" || pathname === "/th" || pathname === "/zh";
  useEffect(() => {
    const element = headerRef.current;
    if (!element) return;

    const root = document.documentElement;
    const syncHeaderHeight = () => {
      root.style.setProperty("--hero-header-height", `${element.offsetHeight}px`);
    };

    syncHeaderHeight();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncHeaderHeight);
      window.addEventListener("scroll", syncHeaderHeight, { passive: true });
      return () => {
        window.removeEventListener("resize", syncHeaderHeight);
        window.removeEventListener("scroll", syncHeaderHeight);
        root.style.removeProperty("--hero-header-height");
      };
    }

    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--hero-header-height");
    };
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update(); window.addEventListener("scroll", update, {passive:true});
    return () => window.removeEventListener("scroll", update);
  }, []);
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");

  return (
    <header ref={headerRef} className={`ground-header brand-material sticky top-0 z-30 border-b border-brand-cream/20 ${scrolled ? "is-scrolled" : ""}`}
      style={{ borderBottom: isHomepage && !scrolled ? "0" : undefined }}
    >
      <Container className={`flex items-center justify-between gap-3 md:transition-[min-height] md:duration-300 ${scrolled ? "min-h-16" : "min-h-20 lg:min-h-22"}`}>
        <Link
          href="/"
          className="ground-brand-zone flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cream"
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label={tCommon("primaryNavigation")}
          className="hidden items-center gap-0 xl:flex"
        >
          {primaryNavItems.map((item) => (
            <Link key={item.href} href={item.href} className="ground-nav-link">
              {t(item.translationKey)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden xl:inline-flex" />
          <Link
            href={bookNowItem.href}
            className={buttonVariants({
              variant: "primary",
              size: "sm",
              className: "ground-header-cta md:transition-[background-color,color,border-color] md:duration-200",
            })}
          >
            {t(bookNowItem.translationKey)}
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
