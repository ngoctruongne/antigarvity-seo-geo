# Multi-Domain Entity Split & Share-of-Voice (SOV) Blueprint

Use this reference whenever an audited brand operates **multiple domains, regional branch sites, or product sub-brands** (for example: a northern HQ domain + southern branch domain + service/factory domain; a `.vn` + `.com` split; or 3–5 owned product sub-brands under one manufacturer).

---

## 1. Why Multi-Domain Fragmentation Hurts Both SEO & AI Search

When one corporate group runs multiple overlapping domains without explicit entity partitioning:
- **AI Search Entity Confusion:** Answer engines (Google AI Overviews, AI Mode, ChatGPT Search, Perplexity) merge or confuse hotlines, emails, YouTube/Facebook handles, and canonical URLs — often citing a sister site or directory instead of the audited domain even on branded queries.
- **Navigation Link-Equity Leakage:** Header/menu items (e.g., "Dịch vụ", "Bảo trì", or a sub-brand tab) pointing out to a sister domain bleed topical authority and crawl priority away from the target domain.
- **Sister-Site SERP Cannibalization:** Multiple group domains target the exact same commercial head terms without regional (`areaServed`) or functional (manufacturing vs retail vs maintenance) differentiation.

---

## 2. Four-Step Multi-Domain & SOV Diagnostic Workflow

### Step 1: Map the Domain & Sub-Brand Graph
Identify every domain and brand name controlled by the group from:
- Header/footer outbound links, contact pages, and `sameAs` arrays
- Tax ID (`taxID` / `Mã số thuế`), shared phone numbers, or shared physical addresses
- Sub-brand names mentioned in product titles/logos
- Dead or broken sibling TLDs (e.g., `.com` failing TLS instead of 301-redirecting to `.vn`)

Record each property's **intended role**:
| Property / Domain | Legal / Operational Role | Geographic Scope (`areaServed`) | Primary Topic / Funnel Role | Current Status |
|---|---|---|---|---|
| Primary domain | e.g., Southern commercial hub | e.g., Southern Vietnam | Commercial & product catalog | Audited target |
| Sister domain A | e.g., Group HQ / Northern hub | e.g., Northern Vietnam | Corporate & Northern sales | Active (competing) |
| Sister domain B | e.g., Technical / maintenance arm | Nationwide | Installation & repair services | Active (receiving menu links) |
| Sibling TLD (`.com`) | Legacy / defensive domain | — | Should 301 -> canonical TLD | Check HTTP/TLS |

### Step 2: Cross-Domain Link Leakage & NAP Collision Audit
Check the audited site's HTML and JSON-LD for:
1. **Menu / Above-the-Fold Outbound Leakage:** Count primary nav, hero, or service links pointing to sister domains instead of internal URLs.
2. **Handle & Contact Collisions:** Compare `Organization` JSON-LD (`telephone`, `email`, `sameAs`) against visible header/footer/contact page links (e.g., footer linking `@BrandRegion` on YouTube while `sameAs` declares `@BrandHQ`, or typos in email domains).

### Step 3: Directional Query Share-of-Voice (SOV) Matrix
Run a structured 6–10 query matrix spanning **Brand**, **Category (Commercial)**, and **Use-Case (Problem/Solution)** queries.
- **Honesty rule:** Without paid AI-visibility scrapers (DataForSEO AI Optimization, SE Ranking, Profound), label the table **Search & Entity Grounding SOV Matrix (WebSearch Proxy)** and never present proxy counts as guaranteed LLM citation percentages.
- Track four columns per query:
  1. Target domain cited? (`true`/`false`)
  2. Sister domain(s) cited instead? (list exact domains)
  3. External SERP competitors cited (top 2–4 domains)
  4. Observed entity/NAP mix-up (e.g., wrong hotline, wrong region, or complete category absence)

### Step 4: Disambiguated `@graph` Schema Architecture
Design `fixes/01-organization-schema.jsonld` using distinct `@id` URIs so search engines and LLMs understand the exact relationship rather than guessing:
- **Regional branch / subsidiary (`subOrganization` or `branchOf`):**
  - Give the audited domain its own `@id` (`https://branch-domain.example/#organization`), distinct `name` + `alternateName`, explicit `areaServed`, and branch-specific `contactPoint` + `sameAs`.
  - Link upward via `"parentOrganization": { "@type": "Organization", "@id": "https://hq-domain.example/#organization", "name": "...", "url": "..." }` (only when the legal parent-child relationship is verified; otherwise list under `TO CONFIRM`).
- **Product sub-brands (`brand`):**
  - Declare owned product lines under `"brand": [{ "@type": "Brand", "name": "..." }]` on the manufacturer `Organization` and reference `"manufacturer": { "@id": "https://domain.example/#organization" }` on each `Product`.

---

## 3. Deliverables Integration

1. Include Section **Multi-Domain Entity Split & SOV** inside `{domain}-audit/GEO-ANALYSIS.md` whenever sister domains or sub-brands are detected.
2. When executive stakeholders need a visual side-by-side comparison of sister-domain cannibalization, competitor SOV, and the entity separation roadmap, generate a self-contained HTML briefing inside `{domain}-audit/` (e.g., `BAO-CAO-SOV-VA-TACH-THUC-THE.html`) — `app/server.py` automatically discovers both `GEO-ANALYSIS.md` and `*.html` files in `*-audit/` directories for viewing in Claude SEO Command Studio.
