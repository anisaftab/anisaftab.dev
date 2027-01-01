import Link from "next/link";

import LogoMark from "@/components/LogoMark";

// Underline grows left to right on hover/keyboard focus; drawn with ::after so layout doesn't shift.
const navLinkClass =
  "relative py-2 text-sm text-text-secondary hover:text-accent focus-visible:text-accent transition-colors duration-300 " +
  "after:absolute after:left-0 after:bottom-1 after:h-px after:w-full after:bg-accent " +
  "after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:ease-out " +
  "hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none";

export default function Header() {
  return (
    <header className="w-full border-b border-border">
      <div className="mx-auto max-w-[760px] px-6 py-1 flex items-center justify-between gap-3">
        {/* Placeholder text logo; h-18 keeps the header the same height as the old image logo */}
        <Link
          href="/"
          aria-label="Anis, home"
          className="h-14 sm:h-18 shrink-0 flex items-center gap-2 hover:text-accent transition-colors duration-150 group"
        >
          <LogoMark size={22} className="hidden min-[360px]:block text-text-primary group-hover:text-accent transition-colors duration-150" />
          <span className="font-serif text-xl font-medium text-text-primary group-hover:text-accent transition-colors duration-150">
            Anis
          </span>
        </Link>
        <nav className="flex gap-3 min-[360px]:gap-4 sm:gap-6">
          <Link href="/#experience" className={navLinkClass}>
            Experience
          </Link>
          <Link href="/#projects" className={navLinkClass}>
            Projects
          </Link>
          <Link href="/resume" className={navLinkClass}>
            Resume
          </Link>
        </nav>
      </div>
    </header>
  );
}
