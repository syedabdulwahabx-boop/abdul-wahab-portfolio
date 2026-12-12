import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { BrandName } from "@/components/brand-name";
import { SocialLinks } from "@/components/social-icons";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Main"
        className="animate-rise shadow-sky mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-1.5 rounded-full border border-border bg-background/80 px-2 py-2 backdrop-blur-xl sm:px-4 sm:py-2.5"
      >
        <SocialLinks className="justify-self-start" />

        <Link
          to="/"
          aria-label="Abdul Wahab, home"
          className="rounded-full px-1 py-1 transition-transform duration-300 hover:scale-105"
        >
          <BrandName className="text-base sm:text-2xl lg:text-[1.75rem]" />
        </Link>

        <a
          href="#contact"
          aria-label="Contact me"
          className="shine bg-sky-gradient shadow-soft group inline-flex h-9 shrink-0 items-center gap-1 justify-self-end rounded-full px-3 text-[0.8rem] sm:text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-10 sm:gap-2 sm:px-5"
        >
          <span>
            Contact<span className="hidden sm:inline"> me</span>
          </span>
          <Send className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4" />
        </a>
      </nav>
    </header>
  );
}
