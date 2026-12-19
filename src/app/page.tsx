const projects = [
  {
    name: "SoroCron",
    description:
      "Decentralized automation for Soroban contracts with scheduled jobs, conditional execution, staked keepers, and TTL protection.",
    tags: ["Rust", "Soroban", "Stellar"],
    url: "https://github.com/Mike008-Div/sorocron",
  },
  {
    name: "SoroMeter",
    description:
      "A Soroban resource profiler and CI budget gate for measuring compute, memory, ledger I/O, fees, and contract regressions.",
    tags: ["Rust", "CLI", "CI"],
    url: "https://github.com/Mike008-Div/sorometer",
  },
  {
    name: "Standing Order",
    description:
      "Pull-based recurring payments for Stellar, supporting subscriptions, memberships, and salaries with SEP-41 tokens.",
    tags: ["Rust", "Soroban", "Payments"],
    url: "https://github.com/Mike008-Div/standing-order",
  },
  {
    name: "SoroLens",
    description:
      "An event indexer and explorer that makes it easy to inspect, search, and understand Soroban contract emissions.",
    tags: ["TypeScript", "Indexing", "Stellar"],
    url: "https://github.com/Mike008-Div/soroban-lens",
  },
  {
    name: "SoroForge",
    description:
      "Scaffolding, test harness, and CI tooling that helps developers build and ship Soroban contracts with confidence.",
    tags: ["Rust", "Tooling", "Testing"],
    url: "https://github.com/Mike008-Div/soroban-forge",
  },
  {
    name: "Stellar Payment UI",
    description:
      "Reusable React components for Stellar balances, QR payments, wallet signing, and transaction history.",
    tags: ["React", "JavaScript", "UI"],
    url: "https://github.com/Mike008-Div/stellar_payment_ui",
  },
];

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Rust",
  "Soroban",
  "Stellar",
  "PostgreSQL",
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="Back to top">
          <span>EC</span>
          <strong>Ekekwe Divine</strong>
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a
          className="nav-cta"
          href="https://github.com/Mike008-Div"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <h1>
            I build useful <span>digital products</span> from idea to scale.
          </h1>
          <p className="hero-summary">
            I&apos;m Ekekwe Divine Chukwuemeka, a full-stack developer based in
            Nigeria, building scalable web applications and developer tools across
            modern web and blockchain ecosystems.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <span>↓</span></a>
            <a
              className="button secondary"
              href="https://github.com/Mike008-Div"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub <span>↗</span>
            </a>
          </div>
        </div>
        <div className="hero-art" aria-label="Developer profile artwork">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="code-card">
            <div className="code-top">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <pre><code>
              <span className="code-purple">const</span> developer = {"{"}<br />
              {"  "}name: <span className="code-green">&quot;Divine&quot;</span>,<br />
              {"  "}role: <span className="code-green">&quot;Full-Stack&quot;</span>,<br />
              {"  "}focus: [<span className="code-green">&quot;Web&quot;</span>, <span className="code-green">&quot;Stellar&quot;</span>]{"\n"}{"}"};
            </code></pre>
          </div>
        </div>
      </section>

      <section className="metrics shell" aria-label="Highlights">
        <div><strong>38+</strong><span>Public repositories</span></div>
        <div><strong>10+</strong><span>Stellar projects</span></div>
        <div><strong>8+</strong><span>Core technologies</span></div>
      </section>

      <section className="section shell" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Selected work</p>
            <h2>Projects that solve real problems.</h2>
          </div>
          <a href="https://github.com/Mike008-Div?tab=repositories" target="_blank" rel="noreferrer">
            View all projects <span>↗</span>
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.name}>
              <div className={`project-visual visual-${index + 1}`}>
                <div className="visual-grid" />
                <span className="project-number">0{index + 1}</span>
                <div className="visual-mark">
                  {index === 0 ? "◷" : index === 1 ? "⌁" : index === 2 ? "↻" : index === 3 ? "◎" : index === 4 ? "◇" : "⌗"}
                </div>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a href={project.url} target="_blank" rel="noreferrer">
                  View repository <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell" id="skills">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Skills & tools</p>
            <h2>Built with a modern stack.</h2>
          </div>
        </div>
        <div className="skill-grid">
          {skills.map((skill, index) => (
            <div className="skill" key={skill}>
              <span>0{index + 1}</span>
              <strong>{skill}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="contact shell" id="contact">
        <p className="eyebrow"><span /> Let&apos;s work together</p>
        <h2>Have an idea? Let&apos;s build it.</h2>
        <p>I&apos;m open to full-stack, frontend, and blockchain engineering opportunities.</p>
        <a className="button primary" href="https://github.com/Mike008-Div" target="_blank" rel="noreferrer">
          Start a conversation <span>↗</span>
        </a>
      </section>

      <footer className="footer shell">
        <p>© {new Date().getFullYear()} Ekekwe Divine Chukwuemeka</p>
        <a href="https://github.com/Mike008-Div" target="_blank" rel="noreferrer">GitHub ↗</a>
      </footer>
    </main>
  );
}
