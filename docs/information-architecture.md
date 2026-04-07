# Information Architecture

## Final sitemap
- `/` Home
- `/services/`
- `/products/`
- `/industries/`
- `/about/`
- `/careers/`
- `/contact/`
- `/process/` (best-practices and delivery methodology details)

## Navigation model
- Primary nav: Home, Services, Products, Industries, About, Careers, Contact.
- Secondary contextual links: Process page linked from Services and Home sections.
- Footer nav includes all primary routes plus Process and legal/supporting links.

## Why this structure
- Aligns with modern B2B expectations and the requested 7-page core structure.
- Preserves all legitimate legacy information by relocating detail-heavy “Best Practices” content into a dedicated Process page instead of burying it.
- Keeps sales journey clear:
  - trust and positioning on Home,
  - capability depth on Services/Products/Industries,
  - credibility on About,
  - hiring and contact conversion points on Careers/Contact.

## Content mapping from legacy to new IA
- `index.htm` -> Home
- `services.htm` + `applicationdevelopment.htm` + `webdevelopment.htm` + `mobileappdevelopment.htm` + `integration&maintenance.htm` -> Services
- `products.htm` -> Products
- `vertical.htm` -> Industries
- `aboutus.htm` + trust/IP language -> About
- `careers.htm` -> Careers
- `contactus.htm` -> Contact
- `bestpractices.htm` + related detail pages (`projectdevelopment.htm`, `timetracking.htm`, `documentation.htm`, `quality&testing.htm`, `configuration.htm`, `intellectualproperty.htm`, `technicalresume.htm`) -> Process
- `bpo.htm` -> Services (BPO and customer operations section)
- `clients.htm` -> About + Home credibility section

## Routing and URL conventions
- Clean lowercase paths and trailing slash consistency.
- No `.htm` legacy URLs in new architecture.
- Static-only pages with canonical metadata.

## Potential future expansions (documented, not implemented)
- Case Studies page only after verified case-study material is available.
- News/Insights page only if editorial ownership is confirmed.
