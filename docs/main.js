import { LayerViz, LAYERS } from "./layers.js";
import { initScroll } from "./scroll.js";

const dict = {
  en: {
    skip: "Skip to content",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.stack": "Skills",
    "nav.contact": "Contact",
    "hero.lead": "I build web applications end to end, from the database to the interface: on the backend, Java and Spring Boot with DDD, hexagonal architecture and reliable event-driven integration over RabbitMQ; on the frontend, TypeScript, React and Next.js. My tests run against a real database, queue and browser.",
    "hero.cta1": "See my projects",
    "hero.cta2": "Get in touch",
    "projects.h": "Projects",
    "projects.intro": "A selection of projects I've built, from Java backends to full-stack TypeScript applications. All of the code is on GitHub.",

    "w.kind": "Java, end-to-end warehouse management system",
    "w.desc": "A warehouse management system that runs warehouse operations from receiving and put-away to picking, counting and shipping, independent of any ERP. Spring Boot backend and React frontend live in separate repositories; Docker Compose brings everything up with one command.",
    "w.p1": "An ERP-independent core: the Mikro and Uyumsoft integrations are adapters of a single ErpOrderGateway contract. Adding a new ERP means writing one service that implements that interface; with no ERP connected, the system runs on local data.",
    "w.p2": "The lifecycle of each unique barcode is managed with Spring Statemachine, and pick-location selection with the Strategy pattern.",
    "w.p3": "Audit history with Hibernate Envers, authorisation with Spring Security and JWT, caching with JCache, schema management with Liquibase.",
    "w.p4": "Integration tests run on Testcontainers with PostgreSQL 18; API contract tests compare the responses of every endpoint the frontend uses against recorded snapshots and catch breaking changes.",
    "w.p5": "For production: Actuator and Prometheus metrics, Sentry error tracking, structured logs, MinIO file storage, WebSocket notifications and embedded Metabase reports.",
    "w.l1": "Backend repository",
    "w.l2": "Frontend repository",
    "w.d1": "single REST endpoint",
    "w.d2": "picks by the company's ERP type",
    "w.d3": "finds adapters at startup",
    "w.cap": "Whichever ERP is connected, the adapters return the same canonical DTOs, so the response the frontend sees never changes.",

    "q.kind": "Java, two event-driven services",
    "q.desc": "Two Spring Boot services that sync products and stock between a back office and an e-commerce storefront. It solves the hard parts of messaging against real infrastructure.",
    "q.p1": "Transactional outbox: the state change and the event are written in the same transaction; the relay publishes with FOR UPDATE SKIP LOCKED so several instances never clash, and waits for publisher confirms in parallel.",
    "q.p2": "At-least-once delivery: idempotent handling and version checks on the consumer side mean duplicate or out-of-order messages still produce the right result.",
    "q.p3": "Architecture rules are enforced with ArchUnit tests; the storefront service was moved step by step from hexagonal to onion architecture.",
    "q.p4": "Acceptance scenarios run with Cucumber, and integration tests with Testcontainers against real RabbitMQ and PostgreSQL.",
    "q.codec": "// same transaction",

    "h.kind": "Java, hexagonal architecture",
    "h.desc": "A Spring Boot project that applies hexagonal architecture through a small order service. Every design decision is written down with its reasoning in the README.",
    "h.p1": "The domain is separate from JPA and immutable; an invalid order object can't be created, and the persistence adapter does the mapping.",
    "h.p2": "The application layer doesn't depend on Spring; use case tests run without a Spring context or Mockito.",
    "h.p3": "Persistable removes the needless SELECT before each insert; the number of SQL statements is verified by a test.",
    "h.p4": "Every layer has its own tests: domain, use case, @WebMvcTest, @DataJpaTest and @SpringBootTest. 33 tests in total.",

    "projects.java": "More Java work",
    "sr.desc": "Retry and recovery scenarios with Spring Retry: which errors to retry, exponential backoff and attempt limits, and a controlled fallback with @Recover at the end.",
    "g.desc": "A schema-first API with Spring for GraphQL; JPA entities, relations and custom scalar types.",

    "projects.ts": "Full-stack and TypeScript",
    "oc.kind": "Self-hosted social media scheduler",
    "oc.desc": "Write once, publish on three platforms. OneClick is a self-hosted social media scheduler that runs Instagram, LinkedIn and TikTok accounts from a single panel: a post is prepared once, each platform's rules are checked before publishing, it is scheduled on a calendar and, when the time comes, shared by a separate BullMQ worker that retries transient failures and prevents double posts. Ready-made tools such as Buffer, Hootsuite, Later or Sprout Social charge a monthly subscription that scales with accounts and users, and keep your clients' tokens in their cloud. OneClick has no licence fee and no account or user cap; data and tokens (encrypted with AES-256-GCM) stay on your infrastructure. Workspaces, brands and roles let an agency manage many clients from one installation.",
    "oc.l1": "Source code",
    "oc.l2": "Live demo",
    "oc.alt": "OneClick banner: one-click posting to Instagram, LinkedIn and TikTok",
    "rm.kind": "Web application",
    "rm.desc": "Turns merged GitLab and GitHub merge requests into a release document with screenshots that a customer can actually read. It captures the screens of the test environment with Playwright, works out with rules which change affected which screen, and opens the result in the web UI, in presentation mode, and as Markdown or PDF.",
    "rm.alt": "Release Manager release document screen, with changed areas outlined in orange",
    "rm.cap": "Screenshot from a fictional demo project.",
    "pa.desc": "An open-source npm package that brings the Hibernate Envers approach to Prisma: every change to a marked model is written to a history table under a central revision, and you can go back to any revision and compare versions. Tested in CI on PostgreSQL, MySQL and SQLite.",
    "s.desc": "A lightweight PowerPoint alternative for in-site announcements and short presentations.",
    "r.desc": "Dijkstra, A*, Bellman-Ford, and 2-opt, Or-opt and Held-Karp for the travelling salesman problem, with results visualised in notebooks.",

    "about.h": "About me",
    "about.p1": "I'm a full stack developer working with Java and Spring Boot on the backend and TypeScript and React on the frontend. I care about keeping the domain model independent of frameworks, designing communication between services with failure in mind, and documenting behaviour with tests. My most comprehensive work, Open WMS, is a warehouse management system I built end to end, from the data model to monitoring in production.",
    "about.p2": "On the frontend I use Next.js and React, and on the TypeScript backend side NestJS and Prisma. I can carry a feature from the database to the interface on my own, and act as a bridge between backend and frontend in a team.",
    "of.h": "What I bring to a team",
    "o1.h": "Backend architecture",
    "o1.p": "Maintainable services built with DDD, hexagonal and onion architecture, with their rules protected by tests.",
    "o2.h": "Reliable integration",
    "o2.p": "RabbitMQ, the transactional outbox, idempotent consumers, retry and backoff strategies.",
    "o3.h": "Testing discipline",
    "o3.p": "Unit and slice tests, integration tests with Testcontainers, acceptance tests with Cucumber, and architecture rules with ArchUnit.",
    "o4.h": "End-to-end ownership",
    "o4.p": "Taking a feature all the way to production, from the data model and the interface to Docker, monitoring and deployment.",

    "stack.h": "Skills",
    "stack.java": "Java and Spring",
    "stack.data": "Data and messaging",
    "stack.test": "Testing",
    "stack.arch": "Architecture",
    "stack.archv": "DDD, hexagonal, onion, event-driven systems, transactional outbox",
    "stack.tools": "Tools",
    "stack.front": "Frontend and TypeScript",

    "contact.h": "Contact",
    "contact.p": "I'm open to conversations about senior full stack roles. If your team needs a developer who can own features end to end, you can reach me by email."
  }
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const altNodes = [...document.querySelectorAll("[data-i18n-alt]")];
const tr = {};
nodes.forEach(n => { tr[n.dataset.i18n] = n.textContent; });
altNodes.forEach(n => { tr[n.dataset.i18nAlt] = n.alt; });
dict.tr = tr;

const btn = document.getElementById("lang");
let lang = "tr";

function setLang(l) {
  lang = l;
  const d = dict[l];
  nodes.forEach(n => { const v = d[n.dataset.i18n]; if (v) n.textContent = v; });
  altNodes.forEach(n => { const v = d[n.dataset.i18nAlt]; if (v) n.alt = v; });
  document.documentElement.lang = l;
  btn.textContent = l === "tr" ? "EN" : "TR";
  btn.setAttribute("aria-label", l === "tr" ? "Switch to English" : "Türkçeye geç");
  try { localStorage.setItem("lang", l); } catch (e) {}
  document.dispatchEvent(new Event("langchange"));
}

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}
const initial = saved || ((navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en");
if (initial !== "tr") setLang(initial);
btn.addEventListener("click", () => setLang(lang === "tr" ? "en" : "tr"));

// tech tags light up, in the layer's colour, as the release wave passes through
const chips = [...document.querySelectorAll(".hero-stack li")];
let litChip = -2;
new LayerViz(document.getElementById("hero-viz"), {
  onWave(w) {
    const i = w < 0 || w > 1.05 ? -1 : Math.min(chips.length - 1, Math.floor(w * chips.length));
    if (i === litChip) return;
    litChip = i;
    chips.forEach((c, j) => c.classList.toggle("lit", j === i));
    if (i >= 0) chips[i].style.setProperty("--glow", LAYERS[Math.round((i / (chips.length - 1)) * (LAYERS.length - 1))]);
  },
});
initScroll();
