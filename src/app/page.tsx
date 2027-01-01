import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto max-w-[720px] px-6 py-12 sm:py-24">
      {/* ─── Intro ─── */}
      <section id="intro" className="mb-14 sm:mb-20">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium leading-tight tracking-tight mb-1">
          Anisaftab Saiyed <span className="font-sans text-lg font-normal text-text-secondary">(Anis)</span>
        </h1>
        <p className="text-sm uppercase tracking-wide text-text-secondary mb-4">Full Stack Software Engineer</p>
        <p className="text-lg text-text-secondary leading-relaxed max-w-lg mb-4">
          Full-stack engineer building reliable, scalable systems - from early-stage startups to enterprises like Cisco.
        </p>
        <p className="text-base text-text-secondary leading-relaxed max-w-lg">
          From refactoring APIs and optimizing databases to managing systems on Azure and AWS - I think like a systems engineer. I have experience across frontend, backend, and DevOps, with AI assistance across the entire SDLC.
        </p>
      </section>

      {/* ─── Technologies ─── */}
      <section id="experience" className="mb-14 sm:mb-20">
        <h2 className="font-serif text-2xl font-medium mb-8">Experience</h2>
        <div className="space-y-8">
          <ExperienceEntry
            company="Cisco"
            role="Software Engineer"
            period="Oct 2026 – Present"
            description="Full-stack contract engineering at enterprise scale. Building and maintaining systems across the stack."
            highlights={[
              "Created a team skill that ports Cypress tests to Playwright and recursively traverses pages to generate meaningful tests beyond the initial migration",
              "Embedded API design consistency checks into the end-to-end delivery workflow, automating report compilation and surfacing suggested fixes for developers to review and action",
            ]}
          />
          <ExperienceEntry
            company="JPlug.io"
            role="Software Engineer"
            period="Sept 2023 – Oct 2026"
            description="Full-stack engineering for an EV charging startup. Building scalable payment systems, multi-tenant apps, and cloud infrastructure."
            highlights={[
              "Migrated Spring Boot services to Go, cutting infra costs by 80%",
              "Designed APIs handling 200K+ monthly requests",
              "Delivered payment system supporting 397,000+ kWh of charging",
            ]}
          />
          <ExperienceEntry
            company="QuikHitch"
            role="Lead Software Engineer"
            period="Nov 2024 – Present"
            description="Technical strategy and architecture for a logistics platform. Rebuilt the web presence and deployment pipeline from scratch."
            highlights={[
              "Rebuilt company website with Next.js and CI/CD automation",
              "Resolved complex AWS Amplify and DNS issues",
              "Defined system architecture and development roadmap",
            ]}
          />
        </div>
      </section>

      {/* ─── Projects ─── */}
      <section id="projects" className="mb-14 sm:mb-20">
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
            description="Machine learning models for text classification - deep learning, NLP, logistic regression."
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

      {/* ─── Technologies ─── */}
      <section id="technologies" className="mb-14 sm:mb-20">
        <h2 className="font-serif text-2xl font-medium mb-8">Technologies</h2>
        <div className="space-y-6">
          <TechCategory
            label="Backend & Distributed Systems"
            items={["Go", "Java", "Spring Boot", "Gin", "Kafka", "REST APIs", "OCPP"]}
          />
          <TechCategory
            label="Cloud & Infrastructure"
            items={["Azure (ACR, AKS, AKV, AFD)", "AWS (EC2, Amplify, RDS)", "Docker", "Kubernetes"]}
          />
          <TechCategory
            label="Full-Stack Product Development"
            items={["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"]}
          />
          <TechCategory
            label="Databases & Data"
            items={["PostgreSQL", "MySQL", "SQLite", "Redis", "Python", "Pandas", "NumPy", "Scikit-Learn"]}
          />
          <TechCategory
            label="DevOps & Deployment"
            items={["GitHub Actions", "Docker", "Kubernetes", "CI/CD Pipelines", "Azure Key Vault"]}
          />
          <TechCategory
            label="Tools & Testing"
            items={["Git", "JUnit", "Mockito", "ESLint", "OAuth"]}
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
          <span key={tech} className="font-mono text-sm sm:text-xs text-text-secondary">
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
            className="link-external inline-block py-1 text-sm text-accent-hover"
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
            className="font-mono text-sm text-primary bg-surface border border-border px-2.5 py-1 rounded inline-flex items-center gap-1.5"
          >
            <TechIcon name={tech} />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

const ICON_MAP: Record<string, string> = {
  "Go": "go",
  "Java": "java",
  "Spring Boot": "spring",
  "Gin": "gin",
  "Kafka": "kafka",
  "REST APIs": "",
  "OCPP": "",
  "React": "react",
  "TypeScript": "typescript",
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss",
  "HTML": "html5",
  "CSS": "css",
  "PostgreSQL": "postgresql",
  "MySQL": "mysql",
  "SQLite": "sqlite",
  "Redis": "redis",
  "Python": "python",
  "Pandas": "pandas",
  "NumPy": "numpy",
  "Scikit-Learn": "scikit-learn",
  "Docker": "docker",
  "Kubernetes": "kubernetes",
  "Azure (ACR, AKS, AKV, AFD)": "",
  "AWS (EC2, Amplify, RDS)": "",
  "GitHub Actions": "github-actions",
  "CI/CD Pipelines": "",
  "Azure Key Vault": "",
  "Git": "github-actions",
  "JUnit": "junit",
  "Mockito": "",
  "ESLint": "eslint",
  "OAuth": "",
};

function TechIcon({ name }: { name: string }) {
  const file = ICON_MAP[name];
  if (!file) return null;
  return (
    <Image
      src={`/icons/${file}.svg`}
      alt=""
      width={16}
      height={16}
      className="w-4 h-4"
      aria-hidden={true}
    />
  );
}

function ExperienceEntry({
  company,
  role,
  period,
  description,
  highlights,
}: {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline flex-wrap gap-x-4">
        <h3 className="font-medium text-primary">
          {company} <span className="font-normal text-text-secondary">· {role}</span>
        </h3>
        <span className="text-sm text-text-secondary">{period}</span>
      </div>
      <p className="text-sm text-text-secondary leading-relaxed mt-1 mb-2">{description}</p>
      <ul className="space-y-1">
        {highlights.map((h, i) => (
          <li key={i} className="text-sm text-text-primary pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-text-secondary">
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
}
