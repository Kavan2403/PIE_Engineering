import { CinematicVideo } from "./components/CinematicVideo";
import { MobileMenu } from "./components/MobileMenu";
import { MotionDirector } from "./components/MotionDirector";
import { assetPath } from "./lib/asset-path";

const capabilities = [
  {
    number: "01",
    label: "Workforce",
    title: "Skilled manpower",
    summary:
      "Project-ready specialists for fabrication, piping, maintenance and industrial operations.",
    details: [
      "Welders across processes and materials",
      "Fabricators, fitters, riggers and operators",
      "Engineers, supervisors and NDT personnel",
    ],
  },
  {
    number: "02",
    label: "Workshop",
    title: "Fabrication",
    summary:
      "Precision fabrication for complex static equipment, structures and multi-metal piping.",
    details: [
      "Heat exchangers, tanks and vessels",
      "Reactors, columns and process piping",
      "Structural fabrication and overlay work",
    ],
  },
  {
    number: "03",
    label: "Precision",
    title: "Design engineering",
    summary:
      "Detailed engineering for pressure equipment used across demanding process industries.",
    details: [
      "ASME, TEMA and API-aligned design",
      "Engineering drawings and detailing",
      "3D modelling for build clarity",
    ],
  },
  {
    number: "04",
    label: "Equipment",
    title: "Machine rental",
    summary:
      "Dependable equipment access that keeps teams mobilised and project schedules moving.",
    details: [
      "SMAW, GTAW, SAW, FCAW and GMAW",
      "Grinding machines and fitter tool kits",
      "Practical support for site mobilisation",
    ],
  },
];

const missions = [
  "Build a technology-oriented, knowledge-intensive organisation.",
  "Apply modern engineering methods that optimise project outcomes.",
  "Sustain innovation for consistent customer satisfaction.",
  "Deliver quality at every stage of each project.",
];

const strengths = [
  "Client-first execution",
  "Superior weld quality",
  "Safety-led work practices",
  "Skilled expert workforce",
  "Customised solutions",
  "On-time delivery focus",
];

const customers = [
  "L&T Heavy Engineering",
  "L&T Hydrocarbon Engineering",
  "L&T Defence",
  "L&T Special Steels & Forgings",
  "Godrej & Boyce",
  "TEMA India",
  "Tatva Chintan Pharmachem",
  "Indian Rayon",
  "McCain Foods",
  "The Anup Engineering",
  "ISGEC Hitachi Zosen",
  "Praj Industries",
  "IDMC Limited",
  "Phenix Construction Technologies",
  "Shree Rama Newsprints",
  "Midas Metcons",
];

const registrations = [
  ["GST", "Registered"],
  ["PF", "Registered"],
  ["ESIC", "Registered"],
  ["NDT capability", "RT · UT · MT · PT · VT"],
];

const capabilityFilms = [
  {
    number: "01",
    verb: "Engineer",
    title: "Pressure, process and possibility — resolved before steel is cut.",
    copy: "Static-equipment design, engineering drawings and 3D modelling aligned to ASME, TEMA and API requirements.",
    tags: ["Pressure vessels", "Heat exchangers", "3D modelling"],
    poster: assetPath("/media/design-engineering.webp"),
    webm: assetPath("/media/design-engineering.webm"),
    mp4: assetPath("/media/design-engineering.mp4"),
  },
  {
    number: "02",
    verb: "Fabricate",
    title: "Complex geometry becomes controlled, repeatable craft.",
    copy: "Heat exchangers, tanks, vessels, reactors, columns, structures and multi-metal piping built with disciplined weld quality.",
    tags: ["CS · LAS · SS", "Reactors + columns", "Overlay work"],
    poster: assetPath("/media/fabrication-work.webp"),
    webm: assetPath("/media/fabrication-work.webm"),
    mp4: assetPath("/media/fabrication-work.mp4"),
  },
  {
    number: "03",
    verb: "Execute",
    title: "The right people and equipment arrive ready to move work.",
    copy: "Specialist welders, fitters, riggers, operators, supervisors, NDT personnel and site-ready machines for industrial execution.",
    tags: ["Skilled teams", "NDT capability", "Machine rental"],
    poster: assetPath("/media/hero-execution.webp"),
    webm: assetPath("/media/hero-execution.webm"),
    mp4: assetPath("/media/hero-execution.mp4"),
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="PIE Engineering & Services home">
          <img src={assetPath("/pie-logo.png")} alt="" width="584" height="427" />
          <span>
            <strong>PIE</strong>
            <small>Engineering &amp; Services</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#work">Work in motion</a>
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#quality">Standards</a>
        </nav>

        <a className="header-cta" href="#contact">
          Start a project <Arrow />
        </a>

        <MobileMenu />
      </header>

      <main id="main-content">
        <section
          className="hero-cinema"
          id="top"
          aria-labelledby="hero-title"
          data-scroll-progress
        >
          <div className="hero-cinema__media" aria-hidden="true">
            <CinematicVideo
              priority
              poster={assetPath("/media/hero-execution.webp")}
              webm={assetPath("/media/hero-execution.webm")}
              mp4={assetPath("/media/hero-execution.mp4")}
            />
          </div>
          <div className="hero-cinema__shade" aria-hidden="true" />
          <div className="hero-cinema__grid" aria-hidden="true" />
          <div className="hero-cinema__bloom" aria-hidden="true" />
          <div className="hero-cinema__scan" aria-hidden="true" />
          <div className="hero-cinema__sparks" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
          </div>

          <div className="hero-cinema__copy">
            <p className="hero-cinema__eyebrow">PIE / Industrial execution since 2016</p>
            <h1 id="hero-title">
              <span className="kinetic-line"><span>Industrial</span></span>
              <span className="kinetic-line"><span>complexity</span></span>
              <span className="kinetic-line kinetic-line--accent"><span>into certainty.</span></span>
            </h1>
            <p className="hero-cinema__intro">
              We unite specialist people, complex fabrication, detailed engineering and
              site-ready machines for high-consequence industrial work.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href="mailto:pieengineering2016@gmail.com?subject=Project%20enquiry%20for%20PIE%20Engineering"
              >
                Discuss your build <Arrow />
              </a>
              <a className="button button-glass" href="#work">
                Watch capability films <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hero-cinema__telemetry" aria-label="Company highlights">
            <div><span>Established</span><strong>2016</strong></div>
            <div><span>Core capabilities</span><strong>04</strong></div>
            <div><span>Design basis</span><strong>ASME · TEMA · API</strong></div>
            <p><i aria-hidden="true" /> Representative capability visual</p>
          </div>

          <a className="hero-cinema__scroll" href="#work">
            <span>Explore work in motion</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section className="customer-rail" aria-labelledby="customer-rail-title">
          <p id="customer-rail-title">Selected customer experience</p>
          <div>
            <span>L&amp;T Heavy Engineering</span>
            <span>Godrej &amp; Boyce</span>
            <span>The Anup Engineering</span>
            <span>Praj Industries</span>
          </div>
        </section>

        <section className="capability-films" id="work" aria-labelledby="films-title">
          <div className="capability-films__intro" data-reveal>
            <p className="eyebrow">Work in motion / 03 chapters</p>
            <h2 id="films-title">
              <span className="word-mask"><span>From intent.</span></span>
              <span className="word-mask"><span>To metal.</span></span>
              <span className="word-mask word-mask--accent"><span>To impact.</span></span>
            </h2>
            <p>
              A cinematic view of how PIE connects engineering thinking, specialist
              fabrication and site execution into one accountable delivery system.
            </p>
          </div>

          <div className="film-stack">
            {capabilityFilms.map((film) => (
              <article className="film-chapter" key={film.number} data-scroll-progress>
                <div className="film-frame">
                  <div className="film-frame__media">
                    <CinematicVideo
                      poster={film.poster}
                      webm={film.webm}
                      mp4={film.mp4}
                    />
                  </div>
                  <div className="film-frame__shade" aria-hidden="true" />
                  <div className="film-frame__grid" aria-hidden="true" />
                  <div className="film-frame__meta">
                    <div className="film-frame__topline">
                      <span>{film.number} / {film.verb}</span>
                      <span>Capability visualisation</span>
                    </div>
                    <div className="film-frame__story">
                      <strong className="film-frame__number">{film.number}</strong>
                      <div>
                        <p>{film.verb}</p>
                        <h3>{film.title}</h3>
                        <div className="film-frame__copy">{film.copy}</div>
                        <ul className="film-frame__tags" aria-label={`${film.verb} capabilities`}>
                          {film.tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <span className="film-frame__progress" aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="kinetic-band" aria-label="Engineered, fabricated and delivered with people, precision and performance">
          <div className="kinetic-track" aria-hidden="true">
            <span>ENGINEERED / FABRICATED / DELIVERED / ENGINEERED / FABRICATED / DELIVERED /</span>
            <span>ENGINEERED / FABRICATED / DELIVERED / ENGINEERED / FABRICATED / DELIVERED /</span>
          </div>
          <div className="kinetic-track kinetic-track--reverse" aria-hidden="true">
            <span>PEOPLE / PRECISION / PERFORMANCE / PEOPLE / PRECISION / PERFORMANCE /</span>
            <span>PEOPLE / PRECISION / PERFORMANCE / PEOPLE / PRECISION / PERFORMANCE /</span>
          </div>
        </section>

        <section className="capabilities section-shell" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 / Core capabilities</p>
              <h2 id="capabilities-title">One partner.<br />Four ways to move work.</h2>
            </div>
            <p>
              PIE brings the people, engineering thinking, fabrication depth and equipment
              access required to take industrial work from plan to completion.
            </p>
          </div>

          <div className="capability-grid">
            {capabilities.map((capability) => (
              <article className="capability-card reveal-on-scroll" key={capability.number}>
                <div className="capability-index">
                  <span>{capability.number} / {capability.label}</span>
                  <i aria-hidden="true" />
                </div>
                <h3>{capability.title}</h3>
                <p>{capability.summary}</p>
                <ul>
                  {capability.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-blueprint" aria-hidden="true">
            <span className="about-orbit orbit-one" />
            <span className="about-orbit orbit-two" />
            <span className="about-cross cross-one" />
            <span className="about-cross cross-two" />
            <strong>PIE</strong>
            <small>Est. 2016</small>
          </div>

          <div className="about-copy">
            <p className="eyebrow">Company / Technology focused</p>
            <h2 id="about-title">Local accountability.<br />Industrial ambition.</h2>
            <p className="about-lead">
              Founded in 2016 by Paresh Patel, PIE Engineering &amp; Services supports
              industrial projects across South Gujarat with strategic leadership,
              skilled execution and a commitment to safe delivery.
            </p>
            <p>
              The company combines hands-on project establishment experience with design
              capability and a wide specialist workforce — built to solve practical
              challenges at every stage of the job.
            </p>
          </div>
        </section>

        <section className="vision-section section-shell" aria-labelledby="vision-title">
          <div className="vision-card vision-primary reveal-on-scroll">
            <p className="eyebrow">Vision / 01</p>
            <h2 id="vision-title">To be the trusted first choice for project installation and fabrication.</h2>
            <p>
              Growing through superior performance, empowered teams and speed of action
              for leading industrial organisations.
            </p>
          </div>

          <div className="mission-card reveal-on-scroll">
            <p className="eyebrow">Mission / 04 commitments</p>
            <ol>
              {missions.map((mission, index) => (
                <li key={mission}>
                  <span>0{index + 1}</span>
                  <p>{mission}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="quality-section" id="quality" aria-labelledby="quality-title">
          <div className="quality-intro">
            <p className="eyebrow">Why PIE / Built for delivery</p>
            <h2 id="quality-title">Quality is not a final check. It is the operating system.</h2>
            <p>
              Our team protects the core business with effective solutions, disciplined
              execution and safety-led project practices.
            </p>
          </div>

          <div className="strength-grid">
            {strengths.map((strength, index) => (
              <div className="strength-item reveal-on-scroll" key={strength}>
                <span>0{index + 1}</span>
                <strong>{strength}</strong>
              </div>
            ))}
          </div>

          <div className="standard-band">
            <div>
              <small>Design standards</small>
              <strong>ASME · TEMA · API</strong>
            </div>
            <div>
              <small>ASNT Level II</small>
              <strong>RT · UT · MT · PT · VT</strong>
            </div>
            <div>
              <small>Material capability</small>
              <strong>CS · LAS · SS · Ni alloys</strong>
            </div>
          </div>
        </section>

        <section className="customers-section section-shell" id="customers" aria-labelledby="customers-title">
          <div className="section-heading compact-heading">
            <div>
              <p className="eyebrow">Customer experience / Industrial India</p>
              <h2 id="customers-title">Work that earns the next call.</h2>
            </div>
            <p>
              The company profile records experience with organisations across heavy
              engineering, energy, chemicals, food and infrastructure.
            </p>
          </div>

          <div className="customer-grid">
            {customers.map((customer, index) => (
              <div key={customer} className="customer-name reveal-on-scroll">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{customer}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="credentials-section" aria-labelledby="credentials-title">
          <div>
            <p className="eyebrow">Registered / Verified</p>
            <h2 id="credentials-title">Ready for serious industrial work.</h2>
          </div>
          <dl className="credential-list">
            {registrations.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="contact-section blueprint-grid" id="contact" aria-labelledby="contact-title">
          <div className="contact-main">
            <p className="eyebrow">Start a project / Surat</p>
            <h2 id="contact-title">Bring us the build that needs certainty.</h2>
            <p>
              Share your manpower, fabrication, design or equipment requirement. We will
              help shape the next practical step.
            </p>
            <a
              className="button button-primary"
              href="mailto:pieengineering2016@gmail.com?subject=Project%20enquiry%20for%20PIE%20Engineering"
            >
              pieengineering2016@gmail.com <Arrow />
            </a>
          </div>

          <div className="contact-details">
            <address>
              <span>Head office</span>
              <strong>Plot No. 43, Nutan Industrial Estate</strong>
              <p>Bhestan Main Road, Surat — 394 230, Gujarat</p>
              <a href="tel:+919429972250">+91 94299 72250</a>
            </address>
            <address>
              <span>Registered office</span>
              <strong>At Khasa, Post Patosan, Ta. Palanpur</strong>
              <p>Dist. Banaskantha — 385 515, Gujarat</p>
            </address>
          </div>
        </section>

        <MotionDirector />
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" aria-label="Back to top">
          <img src={assetPath("/pie-logo.png")} alt="" width="584" height="427" />
          <span><strong>PIE</strong><small>Engineering &amp; Services</small></span>
        </a>
        <p>Serve to nation · Engineered for certainty</p>
        <p>
          © {new Date().getFullYear()} PIE Engineering &amp; Services · Website by{" "}
          <a className="footer-credit" href="https://aimgrowth.in/" target="_blank" rel="noopener">AIM Growth</a>
        </p>
      </footer>
    </>
  );
}
