<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
  <img alt="Yuvraj Singh — Backend Developer specializing in Java, Spring Boot, PostgreSQL, and React" src="./assets/hero-dark.svg" width="100%" />
</picture>

<br />

<a href="https://linkedin.com/in/yuvraj-singh1008"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="https://github.com/0-YuvrajSingh?tab=repositories"><img src="https://img.shields.io/badge/Repositories-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub Repositories" /></a>
<a href="https://leetcode.com/u/0-YuvrajSingh/"><img src="https://img.shields.io/badge/LeetCode-FFA116?style=flat-square&logo=leetcode&logoColor=black" alt="LeetCode" /></a>
<a href="https://agile-track-ivory.vercel.app"><img src="https://img.shields.io/badge/AgileTrack_Live-15803D?style=flat-square&logo=vercel&logoColor=white" alt="AgileTrack Live Demo" /></a>
<a href="https://med-vault-topaz.vercel.app"><img src="https://img.shields.io/badge/MedVault_Live-15803D?style=flat-square&logo=vercel&logoColor=white" alt="MedVault Live Demo" /></a>

</div>

---

### About

I'm a Computer Science undergraduate at **AKGEC** who designs and builds **secure, dependable backend systems** — the kind of software that keeps data consistent, permissions airtight, and releases predictable.

Whether you're a recruiter scanning for shipped impact or an engineer reading system design details, here's the short version: I specialize in **Java, Spring Boot, PostgreSQL, and React**, care deeply about **authorization boundaries and transactional integrity**, and enjoy shipping full-stack apps end-to-end with Docker and versioned database migrations.

---

### Featured Projects

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/projects-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/projects-light.svg" />
  <img alt="Featured GitHub repositories automatically synced from pinned and active projects" src="./assets/projects-dark.svg" width="100%" />
</picture>

<div align="center">
<!-- AUTO:PROJECTS:START -->
`Java` [AgileTrack](https://github.com/0-YuvrajSingh/AgileTrack) · [Live Demo ↗](https://agile-track-ivory.vercel.app) &nbsp;|&nbsp; `Java` [MedVault](https://github.com/0-YuvrajSingh/MedVault) · [Live Demo ↗](https://med-vault-topaz.vercel.app)
<!-- AUTO:PROJECTS:END -->
</div>

<details>
<summary><b>Architecture deep dive — AgileTrack &amp; MedVault</b></summary>
<br />

#### [AgileTrack](https://github.com/0-YuvrajSingh/AgileTrack) · [Live Demo ↗](https://agile-track-ivory.vercel.app)
*Multi-tenant project, dependency, and release management platform for software teams.*
- **Workspace-Scoped Authorization:** Enforces membership and role checks (`OWNER`, `MEMBER`, `VIEWER`) inside the service layer to block cross-workspace access and read-only mutations.
- **Cycle-Free Task Graphs:** Runs bounded BFS traversal (`DependencyCycleDetector.java`) to reject circular task dependencies before persistence.
- **Dynamic Release Readiness:** Evaluates release readiness on the fly (`ReadinessService`) and strictly rejects transitioning to `RELEASED` unless the verdict is `READY`.
- **Concurrency Safety:** Uses JPA `@Version` optimistic locking and translates stale writes into clean `HTTP 409 Conflict` responses via `GlobalExceptionHandler`, backed by Flyway migrations.

#### [MedVault](https://github.com/0-YuvrajSingh/MedVault) · [Live Demo ↗](https://med-vault-topaz.vercel.app)
*Secure role-based clinical record platform for patients, doctors, and administrators.*
- **Real-Time JWT Revocation:** Validates JWT signatures and queries active user status in PostgreSQL on every request so deactivated accounts lose access immediately.
- **Clinical Access Isolation (IDOR Protection):** Verifies patient ownership or active doctor-patient assignment before releasing clinical data; administrators are barred from clinical endpoints via `@PreAuthorize`.
- **Atomic Audit Trails:** Persists medical records, audit snapshots, notifications, and timeline events inside a single `@Transactional` boundary.
- **Modern Stack:** Java 21, Spring Boot 3.2.5, Spring Security 6, PostgreSQL 15, Flyway 10, React 18, TypeScript, Tailwind CSS, TanStack Query, and Docker Compose.

</details>

---

### All Public Projects (Auto-Synced)

<!-- AUTO:REPOS:START -->
| Repository | Focus | Language | Demo | Stars | Updated |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **[AgileTrack](https://github.com/0-YuvrajSingh/AgileTrack)** | Multi-tenant delivery & release management | Java | [Live](https://agile-track-ivory.vercel.app) | ★ 1 | Oct 2026 |
| **[MedVault](https://github.com/0-YuvrajSingh/MedVault)** | Role-based clinical records platform | Java | [Live](https://med-vault-topaz.vercel.app) | ★ 1 | Oct 2026 |
<!-- AUTO:REPOS:END -->

---

### Engineering Pulse

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/activity-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/activity-light.svg" />
  <img alt="52-week GitHub contribution heatmap, streaks, commit breakdown, and top languages" src="./assets/activity-dark.svg" width="100%" />
</picture>

---

### Experience

| Role | Organization | Period | Highlights |
| :--- | :--- | :--- | :--- |
| **Backend Developer Trainee** | Infosys Springboard | Oct 2025 – Dec 2025 | Built JWT-secured Spring Boot REST APIs with RBAC, standardized error handling via `@ControllerAdvice` & Bean Validation, and shipped features in agile sprints with code reviews. |
| **Virtual Web Development Intern** | IBM SkillsBuild (WBCEP) | Jul 2025 – Aug 2025 | Delivered a MERN food-ordering platform with JWT auth, MongoDB schema validation, cart/order APIs tested in Postman, and Git feature-branch workflows. |

---

### Problem Solving & Credentials

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/highlights-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/highlights-light.svg" />
  <img alt="Competitive programming ratings and GATE 2026 qualification scorecard" src="./assets/highlights-dark.svg" width="100%" />
</picture>

---

### Technical Stack

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=java,spring,hibernate,postgres,mysql,mongodb,ts,react,js,tailwind,docker,git,maven,postman&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=java,spring,hibernate,postgres,mysql,mongodb,ts,react,js,tailwind,docker,git,maven,postman&theme=light" />
    <img src="https://skillicons.dev/icons?i=java,spring,hibernate,postgres,mysql,mongodb,ts,react,js,tailwind,docker,git,maven,postman&theme=dark" height="44" alt="Java, Spring, Hibernate, PostgreSQL, MySQL, MongoDB, TypeScript, React, JavaScript, Tailwind CSS, Docker, Git, Maven, Postman" />
  </picture>
</div>

<br />

| Layer | Technologies |
| :--- | :--- |
| **Backend & Security** | Java 21, Spring Boot 3, Spring Security 6, Spring Data JPA / Hibernate, JWT, REST APIs, Node.js |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, TanStack React Query, Axios |
| **Data & Delivery** | PostgreSQL, MySQL, MongoDB, Flyway, Docker, Docker Compose, Maven, Git, Postman |
| **Testing & Core CS** | JUnit 5, Mockito, MockMvc · DSA, OOP, DBMS, Operating Systems, Computer Networks |

---

<div align="center">
<!-- AUTO:UPDATED:START -->
<sub>Auto-generated directly from GitHub GraphQL · Last synced **24 Dec 2026 UTC** · No external stats proxy required</sub>
<!-- AUTO:UPDATED:END -->
</div>
