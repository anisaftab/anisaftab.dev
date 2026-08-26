export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="mx-auto max-w-[760px] px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} Anis Aftab
        </p>
        <nav className="flex gap-5">
          <a
            href="mailto:saiyed.anis0@gmail.com"
            className="text-sm text-text-secondary hover:text-accent transition-colors duration-150"
          >
            Email
          </a>
          <a
            href="https://github.com/anisaftab"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary hover:text-accent transition-colors duration-150"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/anisaftab"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary hover:text-accent transition-colors duration-150"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
