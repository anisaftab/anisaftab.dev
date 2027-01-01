
export default function ResumePage() {
  return (
    <main className="mx-auto max-w-[760px] px-6 py-12 sm:py-24">
      {/* Header + Download */}
      <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-12">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium leading-tight tracking-tight mb-1">
            Anisaftab Saiyed
          </h1>
          <p className="text-sm text-text-secondary">
            <a href="mailto:saiyed.anis0@gmail.com" className="text-accent hover:underline">
              saiyed.anis0@gmail.com
            </a>
            {" · "}
            <a href="https://github.com/anisaftab" className="text-accent hover:underline">
              github.com/anisaftab
            </a>
          </p>
        </div>
        <a
          href="/resume.pdf"
          download
          className="text-sm text-accent border border-accent px-3 py-2 rounded hover:bg-accent hover:text-white transition-colors duration-150 shrink-0"
        >
          Download PDF
        </a>
      </div>

      {/* Education */}
      <Section title="Education">
        <EducationItem
          degree="Bachelor of Computer Science (Data Science)"
          school="University of Ottawa"
          dates="Sep 2021 – April 2024"
          details="Data Structures & Algorithms, Operating Systems, Databases, Software Quality Assurance, Programming Paradigms"
        />
        <EducationItem
          degree="Diploma in Biotechnology Technician"
          school="Loyalist College"
          dates="Jan 2017 – April 2018"
          details="Dean's List"
        />
      </Section>

      {/* Skills */}
      <Section title="Skills">
        <SkillRow label="Languages" items="Python, Java, Go, HTML, CSS, TypeScript, PostgreSQL, MySQL, SQLite" />
        <SkillRow
          label="Technologies"
          items="Git, AWS (EC2, LightSail, RDS), Azure (ACR, AKS, AKV, AFD), REST APIs, React, Spring Boot, Pandas, NumPy, Scikit-Learn, Kafka, Android Studio, JUnit, Gin, OAuth"
        />
      </Section>

      {/* Experience */}
      <Section title="Experience">
        <ExperienceItem
          company="Cisco"
          role="Software Engineer (Contractor)"
          dates="Oct 2026 – Present"
          stack="Ruby on Rails · TypeScript · React · Playwright · AWS · Azure"
          bullets={[
            "Created a team skill that ports Cypress tests to Playwright and recursively traverses pages to generate meaningful tests beyond the initial migration.",
            "Embedded API design consistency checks into the end-to-end delivery workflow, automating report compilation and surfacing suggested fixes for developers to review and action.",
          ]}
        />
        <ExperienceItem
          company="JPlug"
          role="Software Engineer"
          dates="Sept 2023 – Oct 2026"
          stack="Go · Java (Spring Boot) · TypeScript · React · Docker · Kubernetes · Azure · Redis · MySQL · Kafka"
          bullets={[
            "Migrated Spring Boot services into optimized Go microservices, lowering infrastructure costs by 80%.",
            "Designed and maintained scalable RESTful APIs handling 200K+ monthly requests.",
            "Delivered a scalable payment system supporting 397,000+ kWh of EV charging.",
            "Fixed payment workflows via React state refactor, driving 30% higher checkout success.",
            "Built a flexible billing engine supporting per-charger pricing, minute-level time rules, and user-specific models.",
            "Developed a unified payments abstraction layer integrating Auth Codes, Internal Wallet, Stripe, and Arcaipay.",
            "Increased test coverage for Go services from 0% to 70%, reducing bugs by 20%.",
            "Implemented Redis caching for real-time metrics, reducing database write load and cloud storage costs.",
            "Redesigned application to surface key data early, reducing user-required inputs by half.",
            "Streamlined APIs by redesigning 45 endpoints into 33 RESTful routes.",
            "Implemented React i18n supporting 7 languages.",
            "Mentored and reviewed intern contributions; enforced clean code and test coverage.",
            "Authored end-to-end docs for all services, reducing onboarding time by 3 days.",
            "Migrated a single environment into isolated dev/staging/prod environments.",
            "Resolved a critical production outage within hours and instituted a disaster recovery program.",
            "Containerized apps with GitHub Actions CI/CD pipelines, achieving 99% deployment success rate.",
            "Centralized secrets in Azure Key Vault; decommissioned obsolete repos.",
          ]}
        />
        <ExperienceItem
          company="QuikHitch"
          role="Lead Software Engineer"
          dates="Nov 2024 – Present"
          stack="TypeScript · Next.js · React · AWS (Amplify, EC2)"
          bullets={[
            "Led technical strategy and solution architecture for the QuikHitch platform.",
            "Rebuilt the company website from the ground up using Next.js and React.",
            "Designed and implemented CI/CD pipelines for the marketing website.",
            "Diagnosed and resolved complex AWS Amplify and DNS configuration issues.",
          ]}
        />
        <ExperienceItem
          company="Partnership Coordinator"
          dates="May 2023 – Oct 2024"
          stack="JavaScript"
          bullets={[
            "Automated email outreach by scripting Gmail draft generation from Google Sheets data.",
          ]}
        />
      </Section>

      {/* Projects */}
      <Section title="Projects">
        <ProjectItem
          title="ML Spam Email Detector"
          dates="Jan – Apr 2024"
          stack="Pandas · NumPy · Scikit-Learn · spaCy · Streamlit"
          bullets={[
            "Led a 2-person team to build an end-to-end spam detection app.",
            "Refactored code to reduce notebook size by 30% and training time by 10 minutes.",
          ]}
        />
        <ProjectItem
          title="Hybrid Hash-Join for PostgreSQL"
          dates="Sept – Dec 2023"
          stack="C · PostgreSQL"
          bullets={[
            "Implemented double hash-join in PostgreSQL, cutting query response time by 50% on large datasets.",
          ]}
        />
        <ProjectItem
          title="DBScan with K-D Tree Acceleration"
          dates="Oct – Dec 2022"
          stack="Java · Python · Open3D"
          bullets={[
            "Optimized DBScan's neighbor search with a K-D Search Tree, yielding a 6x speed-up per point.",
          ]}
        />
        <ProjectItem
          title="Enroll: Course Enrollment Android App"
          dates="Sept – Dec 2021"
          stack="Java · Android Studio · SQLite · JUnit · Mockito"
          bullets={[
            "Led a 4-member team through the complete SDLC, reducing bugs by 30% through proactive code reviews.",
          ]}
        />
      </Section>

    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const id = title.toLowerCase().replace(/\s+/g, "-");
  return (
    <section id={id} className="mb-12">
      <h2 className="font-serif text-2xl font-medium mb-6 pb-2 border-b border-border">
        {title}
      </h2>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

function EducationItem({
  degree,
  school,
  dates,
  details,
}: {
  degree: string;
  school: string;
  dates: string;
  details: string;
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline flex-wrap gap-x-4">
        <h3 className="font-medium text-primary">{degree}</h3>
        <span className="text-sm text-text-secondary">{dates}</span>
      </div>
      <p className="text-sm text-text-secondary italic">{school}</p>
      <p className="text-sm text-text-secondary mt-1">{details}</p>
    </div>
  );
}

function SkillRow({ label, items }: { label: string; items: string }) {
  return (
    <div className="flex flex-wrap gap-x-2">
      <span className="font-medium text-primary text-sm">{label}:</span>
      <span className="text-sm text-text-secondary">{items}</span>
    </div>
  );
}

function ExperienceItem({
  company,
  role,
  dates,
  stack,
  bullets,
}: {
  company: string;
  role?: string;
  dates: string;
  stack: string;
  bullets: string[];
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline flex-wrap gap-x-4">
        <h3 className="font-medium text-primary">{company}</h3>
        <span className="text-sm text-text-secondary">{dates}</span>
      </div>
      {role && <p className="text-sm text-text-secondary italic mt-0.5">{role}</p>}
      <p className="font-mono text-sm sm:text-xs text-text-secondary mt-0.5 mb-2">{stack}</p>
      <ul className="space-y-1">
        {bullets.map((b, i) => (
          <li key={i} className="text-sm text-text-primary leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-text-secondary">
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectItem({
  title,
  dates,
  stack,
  bullets,
}: {
  title: string;
  dates: string;
  stack: string;
  bullets: string[];
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline flex-wrap gap-x-4">
        <h3 className="font-medium text-primary">{title}</h3>
        <span className="text-sm text-text-secondary">{dates}</span>
      </div>
      <p className="font-mono text-sm sm:text-xs text-text-secondary mt-0.5 mb-2">{stack}</p>
      <ul className="space-y-1">
        {bullets.map((b, i) => (
          <li key={i} className="text-sm text-text-primary leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-text-secondary">
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
