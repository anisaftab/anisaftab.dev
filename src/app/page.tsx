export default function Home() {
  return (
    <main className="mx-auto max-w-[720px] px-6 py-24">
      {/* ─── Intro ─── */}
      <section id="intro" className="mb-20">
        <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight mb-1">
          Anis Aftab
        </h1>
        <p className="text-sm uppercase tracking-wide text-text-secondary mb-4">Full Stack Software Engineer</p>
        <p className="text-lg text-text-secondary leading-relaxed max-w-lg mb-4">
          Full-stack engineer building reliable, scalable systems at{" "}
          <a
            href="https://jplug.io"
            className="text-accent underline underline-offset-2 decoration-accent/40 hover:decoration-accent transition-colors duration-150"
          >
            JPlug.io
          </a>
          , an EV charging startup.
        </p>
        <p className="text-base text-text-secondary leading-relaxed max-w-lg">
          From refactoring APIs and optimizing databases to deploying Kubernetes
          clusters on Azure — I think like a systems engineer, not just a coder.
          Clean code, meaningful documentation, one problem at a time.
        </p>
      </section>

      {/* ─── Technologies ─── */}
      <section id="technologies" className="mb-20">
        <h2 className="font-serif text-2xl font-medium mb-8">Technologies</h2>
        <div className="space-y-6">
          <TechCategory
            label="Languages"
            items={["Go", "Java", "Python", "TypeScript", "HTML", "CSS", "SQL"]}
          />
          <TechCategory
            label="Backend & Frameworks"
            items={["Spring Boot", "Gin", "Next.js", "React", "REST APIs", "Kafka", "OCPP"]}
          />
          <TechCategory
            label="Databases"
            items={["PostgreSQL", "MySQL", "SQLite", "Redis"]}
          />
          <TechCategory
            label="DevOps & Cloud"
            items={[
              "Docker",
              "Kubernetes",
              "GitHub Actions",
              "Azure (ACR, AKS, AKV, AFD)",
              "AWS (EC2, Amplify, RDS)",
            ]}
          />
          <TechCategory
            label="Tools & Testing"
            items={["Git", "JUnit", "Mockito", "ESLint", "OAuth", "Android Studio"]}
          />
        </div>
      </section>

      {/* ─── Projects ─── */}
      <section id="projects" className="mb-20">
        <h2 className="font-serif text-2xl font-medium mb-8">Projects</h2>
        <div className="space-y-6">
          <ProjectCard
            title="JPlug Multi-Tenant App"
            description="EV charging platform serving multiple white-label clients with per-tenant theming, billing, and i18n."
            stack={["React", "TypeScript", "i18n-react", "Tailwind CSS"]}
            links={[
              { label: "app.jplug.io", href: "https://app.jplug.io" },
              { label: "app.zigo.am", href: "https://app.zigo.am" },
              { label: "grata.jplug.io", href: "https://grata.jplug.io" },
              { label: "dashboard.jplug.io", href: "https://dashboard.jplug.io" },
            ]}
          />
          <ProjectCard
            title="QuikHitch Website"
            description="Marketing website rebuilt from the ground up with modern tooling and CI/CD."
            stack={["Next.js", "React", "Tailwind CSS"]}
            links={[
              { label: "quikhitch.com", href: "https://quikhitch.com" },
            ]}
          />
          <ProjectCard
            title="Enroll"
            description="Android course enrollment app. Led a 4-member team through the full SDLC."
            stack={["Java", "Android Studio", "SQLite"]}
            links={[
              { label: "GitHub", href: "https://github.com/Anisaftab/Enroll" },
            ]}
          />
          <ProjectCard
            title="AI Empirical Studies"
            description="Machine learning models for text classification — deep learning, NLP, logistic regression."
            stack={["Pandas", "NumPy", "Scikit-Learn", "spaCy", "Jupyter"]}
            links={[
              { label: "Deep Learning & NLP", href: "https://colab.research.google.com/drive/1tqQxcdF3sGtpYOmXxo-bW_VmOef0E_ew?usp=sharing" },
              { label: "Logistic Regression", href: "https://colab.research.google.com/drive/17w1YeqScIgdVM79pnRmIupZe8FH0wxbK?usp=sharing" },
            ]}
          />
          <ProjectCard
            title="DBScan with K-D Tree"
            description="Optimized DBScan neighbor search with a K-D tree, yielding 6x speed-up per point."
            stack={["Java", "Python", "Open3D"]}
            links={[
              { label: "GitHub", href: "https://gitfront.io/r/Anisaftab/23dQEbYrYVkf/dbscan/" },
            ]}
          />
        </div>
      </section>

    </main>
  );
}

function ProjectCard({
  title,
  description,
  stack,
  links,
}: {
  title: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
}) {
  return (
    <div className="p-5 rounded-md bg-surface border border-border transition-transform duration-200 ease-out hover:-translate-y-0.5">
      <h3 className="font-serif text-xl font-medium mb-1">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed mb-3">{description}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {stack.map((tech) => (
          <span key={tech} className="font-mono text-xs text-text-secondary">
            {tech}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent underline underline-offset-2 decoration-accent/40 hover:decoration-accent transition-colors duration-150"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function TechCategory({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-2">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((tech) => (
          <span
            key={tech}
            className="font-mono text-sm text-primary bg-surface border border-border px-2.5 py-1 rounded"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
