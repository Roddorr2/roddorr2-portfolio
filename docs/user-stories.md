# User Stories & Acceptance Criteria (Gherkin)

## US-01 — Scan Candidate Value Proposition (`FR-01`, `NFR-07`)

> As a **recruiter**, I want to understand the candidate's hybrid profile and reach their projects, CV, or contact within seconds of landing on `/`.

```gherkin
Feature: Homepage triage
  Scenario: Recruiter lands on homepage
    Given I open "/"
    Then I see a single h1, the canonical positioning line, and the method line
    And I see a primary CTA to "/proyectos", a secondary CTA to "/contacto", and a header link to "/cv.pdf"
    And the footer does not duplicate "/cv.pdf"
    And no forbidden either/or discipline framing appears anywhere on the page
```

## US-02 — Browse Featured Projects (`FR-02`)

> As a **recruiter or tech lead**, I want a scannable index of featured projects so I can pick which case study to inspect.

```gherkin
Feature: Projects index
  Scenario: Visitor browses projects
    Given I open "/proyectos"
    Then I see 4 featured project cards: StockPulse, Folium, Dental Caries App, and DSP Audio Engine
    And each card shows its domain, status, summary, tech stack icons, and case-study link
    And I see a one-line mention for Credit Scoring
```

## US-03 — Audit a Technical Case Study (`FR-03`)

> As a **tech lead**, I want concise, evidence-focused case studies with honest scope boundaries so I can evaluate architectural judgment.

```gherkin
Feature: Case-study detail pages
  Scenario Outline: Tech lead audits a case study
    Given I open "<route>"
    Then I see the sections "Contexto y problema", "Decisiones técnicas", "Evidencia y resultados", and "Qué aprendí"
    And no browser console or page errors occur

    Examples:
      | route                        |
      | /proyectos/stockpulse        |
      | /proyectos/folium            |
      | /proyectos/dental-caries-app |
      | /proyectos/dsp-audio-engine  |

  Scenario: Scope honesty disclosures remain explicit
    Given I open "/proyectos/folium"
    Then I see that Meilisearch and Reverb are planned and not delivered
    Given I open "/proyectos/dental-caries-app"
    Then I see that it is academic work and not a certified medical device
```

## US-04 — Download Static CV (`FR-04`)

> As a **recruiter**, I want one-click access to the candidate's PDF CV so I can attach it to a hiring pipeline.

```gherkin
Feature: Static CV download
  Scenario: Recruiter fetches CV PDF
    When I request "/cv.pdf"
    Then the response status is 200
    And the content-type is "application/pdf"
    And the payload starts with "%PDF-"
```

## US-05 — Review Background & Experience (`FR-05`)

> As a **hiring manager**, I want a compressed timeline of roles, education, languages, and technical areas on `/sobre-mi`.

```gherkin
Feature: About page
  Scenario: Visitor reviews candidate background
    Given I open "/sobre-mi"
    Then I see a 4-role chronological experience timeline with stack icons
    And I see education, languages, and core technical areas
```

## US-06 — Contact Privately Without Forms (`FR-06`, `NFR-06`)

> As a **recruiter**, I want direct email and copy-to-clipboard actions alongside availability and timezone context, without exposing the candidate's email to scrapers.

```gherkin
Feature: Private direct contact
  Scenario: Static HTML protects email while runtime actions work
    Given I fetch the raw static HTML of "/contacto"
    Then the response contains no plain email address and no raw "mailto:" string
    When I open "/contacto" in the browser
    Then the primary CTA has a runtime "mailto:" href with a pre-filled subject
    And clicking "Copiar correo" announces "Correo copiado" via an aria-live="polite" region
    And the context panel displays "Perfil" with the canonical positioning string
```

## US-07 — Navigate on Mobile, Keyboard & Reduced Motion (`FR-07`, `NFR-02`, `NFR-03`, `NFR-04`, `NFR-05`)

> As a **mobile or assistive-technology user**, I want accessible navigation, properly sized tap targets, and respect for reduced-motion preferences across every route.

```gherkin
Feature: Accessibility, responsiveness, and motion
  Scenario: Mobile menu single-icon state and keyboard focus
    Given I open "/" on a mobile viewport
    Then the menu toggle is at least 44x44 CSS px and shows exactly one icon
    When I activate the menu toggle
    Then aria-expanded becomes "true", its accessible name becomes "Cerrar menú", and only the close icon is visible
    When I press Escape
    Then the drawer closes, aria-expanded becomes "false", and focus returns to the toggle button

  Scenario: Automated WCAG 2.1 AA and reduced-motion checks
    Given I visit each route in light and dark themes on desktop and mobile
    Then axe-core reports zero WCAG 2.1 AA violations
    And under prefers-reduced-motion: reduce all elements are immediately visible
```

## US-08 — Fast, Discoverable Static Site (`FR-08`, `NFR-01`)

> As a **tech lead**, I want verified Lighthouse performance/SEO gates and valid discovery files so the site itself demonstrates engineering rigor.

```gherkin
Feature: Performance and SEO baseline
  Scenario: Lighthouse CI and discovery files pass
    Given the static site is built into "dist/"
    When Lighthouse CI runs in mobile mode against the core routes
    Then Performance, Accessibility, Best Practices, and SEO are all >= 95
    And "/robots.txt" and "/sitemap-index.xml" respond with HTTP 200
```
