<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/bento-hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/bento-hero-light.svg" />
  <img alt="Yuvraj Singh — Bento developer dashboard with activity ring, stack mix donut, commit velocity sparkline, and problem-solving scorecard" src="./assets/bento-hero-dark.svg" width="100%" />
</picture>

<br />

<a href="https://linkedin.com/in/yuvraj-singh1008"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" height="28" alt="LinkedIn" /></a>&nbsp;
<a href="https://github.com/0-YuvrajSingh?tab=repositories"><img src="https://img.shields.io/badge/GitHub_Repos-0F172A?style=for-the-badge&logo=github&logoColor=white" height="28" alt="GitHub Repositories" /></a>&nbsp;
<a href="https://leetcode.com/u/0-YuvrajSingh/"><img src="https://img.shields.io/badge/LeetCode-F59E0B?style=for-the-badge&logo=leetcode&logoColor=black" height="28" alt="LeetCode" /></a>&nbsp;
<a href="https://agile-track-ivory.vercel.app"><img src="https://img.shields.io/badge/AgileTrack_Live-059669?style=for-the-badge&logo=vercel&logoColor=white" height="28" alt="AgileTrack Live Demo" /></a>&nbsp;
<a href="https://med-vault-topaz.vercel.app"><img src="https://img.shields.io/badge/MedVault_Live-0284C7?style=for-the-badge&logo=vercel&logoColor=white" height="28" alt="MedVault Live Demo" /></a>

</div>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/arch-showcase-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/arch-showcase-light.svg" />
  <img alt="Animated system architecture flow diagrams for AgileTrack and MedVault" src="./assets/arch-showcase-dark.svg" width="100%" />
</picture>

<div align="center">
<!-- AUTO:PROJECTS:START -->
`Java` [AgileTrack](https://github.com/0-YuvrajSingh/AgileTrack) · [Live Demo ↗](https://agile-track-ivory.vercel.app) &nbsp;|&nbsp; `Java` [MedVault](https://github.com/0-YuvrajSingh/MedVault) · [Live Demo ↗](https://med-vault-topaz.vercel.app)
<!-- AUTO:PROJECTS:END -->
</div>

<details>
<summary><b>Explore engineering deep dive &mdash; AgileTrack &amp; MedVault</b></summary>
<br />

#### [AgileTrack](https://github.com/0-YuvrajSingh/AgileTrack) · [Live Demo ↗](https://agile-track-ivory.vercel.app)
*Multi-tenant project, dependency, and release management platform for software teams.*
- **Workspace-Scoped Authorization:** Strictly isolates tenant access inside `WorkspaceService`, blocking cross-workspace reads and `VIEWER` mutations.
- **Cycle-Free Task Graphs:** Runs bounded BFS traversal (`DependencyCycleDetector.java`) to prevent circular task dependencies.
- **Dynamic Release Readiness:** `ReadinessService` aggregates task states and blockers and rejects transitioning to `RELEASED` unless the verdict is `READY`.
- **Concurrency Safety:** Uses JPA `@Version` optimistic locking and translates stale writes into `HTTP 409 Conflict` via `GlobalExceptionHandler`, with Flyway migrations.

#### [MedVault](https://github.com/0-YuvrajSingh/MedVault) · [Live Demo ↗](https://med-vault-topaz.vercel.app)
*Secure role-based clinical record platform for patients, doctors, and administrators.*
- **Real-Time JWT Revocation:** Validates token signatures and queries active user status in PostgreSQL on every request so deactivated accounts lose access immediately.
- **IDOR &amp; Role Isolation:** Enforces patient ownership and active doctor-patient assignment checks; administrators are barred from clinical endpoints via `@PreAuthorize`.
- **Atomic Audit Trails:** Persists medical records, audit snapshots, notifications, and timeline events inside a single `@Transactional` boundary.
- **Stack:** Java 21, Spring Boot 3.2.5, Spring Security 6, PostgreSQL 15, Flyway 10, React 18, TypeScript, Tailwind CSS, TanStack Query, and Docker Compose.

</details>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/snake-light.svg" />
  <img alt="Animated GitHub contribution snake moving across Yuvraj Singh's real 52-week contribution heatmap" src="./assets/snake-dark.svg" width="100%" />
</picture>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/projects-bento-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/projects-bento-light.svg" />
  <img alt="Auto-synced bento cards of pinned and featured public GitHub repositories" src="./assets/projects-bento-dark.svg" width="100%" />
</picture>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/experience-bento-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/experience-bento-light.svg" />
  <img alt="Experience timeline covering Infosys Springboard and IBM SkillsBuild alongside engineering pillars" src="./assets/experience-bento-dark.svg" width="100%" />
</picture>

<br />

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=java,spring,hibernate,postgres,mysql,mongodb,ts,react,js,tailwind,docker,git,maven,postman&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=java,spring,hibernate,postgres,mysql,mongodb,ts,react,js,tailwind,docker,git,maven,postman&theme=light" />
    <img src="https://skillicons.dev/icons?i=java,spring,hibernate,postgres,mysql,mongodb,ts,react,js,tailwind,docker,git,maven,postman&theme=dark" height="46" alt="Java, Spring, Hibernate, PostgreSQL, MySQL, MongoDB, TypeScript, React, JavaScript, Tailwind CSS, Docker, Git, Maven, Postman" />
  </picture>
</div>

<br />

<details>
<summary><b>All public projects table (auto-synced)</b></summary>
<br />

<!-- AUTO:REPOS:START -->
| Repository | Focus | Language | Demo | Stars | Updated |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **[AgileTrack](https://github.com/0-YuvrajSingh/AgileTrack)** | Multi-tenant delivery & release management | Java | [Live ↗](https://agile-track-ivory.vercel.app) | 1 | Oct 2026 |
| **[MedVault](https://github.com/0-YuvrajSingh/MedVault)** | Role-based clinical records platform | Java | [Live ↗](https://med-vault-topaz.vercel.app) | 1 | Oct 2026 |
<!-- AUTO:REPOS:END -->

</details>

<br />

<div align="center">
<!-- AUTO:UPDATED:START -->
<sub>Auto-synced directly from GitHub GraphQL · Last updated **24 Dec 2026 UTC** · Dual-theme SVG Bento &amp; Contribution Snake</sub>
<!-- AUTO:UPDATED:END -->
</div>
