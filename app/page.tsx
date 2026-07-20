const projects = [
  {
    number: "01",
    title: "Secure Ops Scheduler",
    category: "Desktop • Segurança • Dados",
    description:
      "Plataforma de agenda operacional com autenticação, perfis de acesso, importação de planilhas, auditoria e sincronização em tempo real.",
    stack: ["React", "TypeScript", "Tauri", "Supabase", "PostgreSQL"],
    href: "https://github.com/011godoyy/secure-ops-scheduler",
    accent: "green",
  },
  {
    number: "02",
    title: "Operations Control Center",
    category: "Rust • Local-first • Relatórios",
    description:
      "Sistema desktop para consolidar dados operacionais, controlar demandas, gerar relatórios e manter backups criptografados.",
    stack: ["React", "Rust", "Tauri", "SQLite", "AES-GCM"],
    href: "https://github.com/011godoyy/operations-control-center",
    accent: "violet",
  },
  {
    number: "03",
    title: "Operational Data Analytics",
    category: "Python • Indicadores • Automação",
    description:
      "Pipeline reprodutível que valida registros, calcula KPIs operacionais e gera tabelas gerenciais e dashboard com dados sintéticos.",
    stack: ["Python", "pandas", "Pillow", "ETL", "GitHub Actions"],
    href: "https://github.com/011godoyy/operational-analytics",
    accent: "blue",
  },
];

const capabilities = [
  ["Software", "React, TypeScript, Python, Rust e aplicações desktop"],
  ["Dados", "Tratamento, validação, indicadores e relatórios gerenciais"],
  ["Automação", "Planilhas, importação, exportação e melhoria de processos"],
  ["Qualidade", "Controle de acesso, testes, auditoria e documentação técnica"],
];

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <a className="brand" href="#top" aria-label="Início">
          VG<span>.</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#experiencia">Experiência</a>
        </nav>
        <a
          className="nav-cta"
          href="https://www.linkedin.com/in/vitor-godoy-4599252aa"
          target="_blank"
          rel="noreferrer"
        >
          Conversar <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="eyebrow"><span /> Disponível para oportunidades</div>
        <h1>
          Software que organiza.
          <br />
          Dados que <em>decidem.</em>
        </h1>
        <div className="hero-bottom">
          <p>
            Sou <strong>Vitor Godoy Rodrigues</strong>, estudante de Sistemas de Informação em São Paulo. Transformo rotinas operacionais em aplicações seguras, automações e análises claras.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projetos">Ver projetos <span>↓</span></a>
            <a className="button ghost" href="https://github.com/011godoyy" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="hero-metrics">
          <div><strong>03</strong><span>projetos técnicos</span></div>
          <div><strong>02</strong><span>aplicações desktop</span></div>
          <div><strong>01</strong><span>pipeline de dados</span></div>
          <div className="metric-note">Desenvolvimento<br />Dados<br />Automação</div>
        </div>
      </section>

      <section className="section projects" id="projetos">
        <div className="section-heading">
          <span>Projetos selecionados</span>
          <h2>Problemas reais.<br />Soluções demonstráveis.</h2>
          <p>Código, documentação e decisões de engenharia apresentados com dados públicos e sintéticos.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-card ${project.accent}`} key={project.title}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-visual" aria-hidden="true">
                <div className="window-bar"><i /><i /><i /></div>
                <div className="visual-sidebar" />
                <div className="visual-content">
                  <div className="visual-line wide" />
                  <div className="visual-line" />
                  <div className="visual-cards"><i /><i /><i /></div>
                  <div className="visual-chart"><i /><i /><i /><i /><i /></div>
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="stack-list">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                Explorar repositório <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section about" id="sobre">
        <div className="about-intro">
          <span className="section-label">Sobre mim</span>
          <h2>Entre a operação e o código, eu construo a ponte.</h2>
        </div>
        <div className="about-copy">
          <p className="lead">Minha experiência começou perto dos processos: organizando demandas, conferindo informações e criando controles que precisavam funcionar todos os dias.</p>
          <p>Hoje, uno essa visão prática ao desenvolvimento de software e à análise de dados. Meu foco é criar soluções compreensíveis, seguras e úteis — da interface ao banco de dados.</p>
          <div className="capabilities">
            {capabilities.map(([title, description]) => (
              <div key={title}><strong>{title}</strong><span>{description}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section experience" id="experiencia">
        <div className="section-heading compact">
          <span>Trajetória</span>
          <h2>Experiência aplicada.</h2>
        </div>
        <div className="timeline">
          <article>
            <time>2026 — atual</time>
            <div><h3>Secretaria Municipal de Urbanismo e Licenciamento</h3><p>Estágio • Apoio Administrativo</p></div>
            <p>Organização de agendas técnicas, tratamento de dados, acompanhamento de processos e automação de controles operacionais.</p>
          </article>
          <article>
            <time>2024 — 2025</time>
            <div><h3>São Paulo Transporte S/A</h3><p>Estágio • Secretaria Administrativa</p></div>
            <p>Controle de informações, manutenção de planilhas, padronização de registros e suporte a fluxos de processos internos.</p>
          </article>
          <article>
            <time>Em curso</time>
            <div><h3>Sistemas de Informação</h3><p>Faculdade Impacta</p></div>
            <p>Formação orientada a desenvolvimento, dados, processos e governança de tecnologia da informação.</p>
          </article>
        </div>
      </section>

      <section className="contact">
        <span>Próximo desafio</span>
        <h2>Vamos construir algo que funcione de verdade?</h2>
        <div>
          <a className="button light" href="https://www.linkedin.com/in/vitor-godoy-4599252aa" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="button outline-light" href="https://github.com/011godoyy" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top">VG<span>.</span></a>
        <p>Vitor Godoy Rodrigues • São Paulo, Brasil</p>
        <p>Desenvolvimento • Dados • Automação</p>
      </footer>
    </main>
  );
}
