import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full border-b border-border">
      <div className="mx-auto max-w-[760px] px-6 py-1 flex items-center justify-between">
        <Link href="/" className="group">
          <Image
            src="/anisaftab-arabic-logo.svg"
            alt="Anis Aftab"
            width={120}
            height={68}
            className="h-18 w-auto opacity-80 group-hover:opacity-100 transition-opacity duration-150"
          />
        </Link>
        <nav className="flex gap-6">
          <Link href="/" className="text-sm text-text-secondary hover:text-accent transition-colors duration-150">
            Home
          </Link>
          <Link href="/resume" className="text-sm text-text-secondary hover:text-accent transition-colors duration-150">
            Resume
          </Link>
        </nav>
      </div>
    </header>
  );
}
