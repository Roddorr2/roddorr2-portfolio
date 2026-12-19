# User Stories & Acceptance Criteria (`v0.1.0`)

## US-01 — Rapid Recruiter Triage (Home)

**Traces to:** `FR-01`, `NFR-01`, `NFR-04`

> As a **recruiter**, I want to understand the candidate's target role, core value proposition, and key links within seconds of landing on the homepage, so that I can decide whether to review their projects or CV.

```gherkin
Feature: Homepage triage
  Scenario: Recruiter lands on homepage
    Given I open "/"
    Then I see a single main heading (h1) and a concise positioning summary
    And I see a primary link to "/proyectos"
    And I see secondary links to "/contacto" and "/cv.pdf"
    And the page renders without horizontal overflow at 320px width
```

## US-02 — Browse Featured Projects

**Traces to:** `FR-02`

> As a **recruiter or tech lead**, I want to scan a concise index of featured engineering projects and their tech stacks, so that I can choose which case study to inspect in depth.

```gherkin
Feature: Projects index
  Scenario: Visitor browses featured projects
    Given I navigate to "/proyectos"
    Then I see 4 featured project cards: StockPulse, Folium, Dental Caries App, and DSP Audio Engine
    And each card displays its stack tags, short summary, and a working link to its case study
    And I see a one-line mention with a link for the Credit Scoring project
```

## US-03 — Audit a Technical Case Study

**Traces to:** `FR-03`

> As a **tech lead**, I want to read structured case studies covering architectural decisions, scope honesty, and verifiable outcomes, so that I can assess how the engineer thinks and delivers software.

```gherkin
Feature: MDX case studies
  Scenario Outline: Tech lead inspects a case study
    Given I navigate to "<route>"
    Then I see the project heading and metadata
    And I see all six case-study sections: Problema, Mi rol, Decisiones técnicas clave, Resultados y evidencia, Qué aprendí, and Enlaces
    And no browser console errors occur

    Examples:
      | route                            |
      | /proyectos/stockpulse            |
      | /proyectos/folium                |
      | /proyectos/dental-caries-app     |
      | /proyectos/dsp-audio-engine      |
```

## US-04 — Download Static CV

**Traces to:** `FR-04`

> As a **recruiter**, I want to open or download the candidate's CV PDF in one click, so that I can attach it to an internal hiring pipeline.

```gherkin
Feature: Static CV download
  Scenario: Recruiter requests CV PDF
    Given I am on "/" or "/contacto"
    When I follow the CV link to "/cv.pdf"
    Then the server responds with HTTP status 200
    And the response content-type is "application/pdf"
```

## US-05 — Review Candidate Background

**Traces to:** `FR-05`

> As a **recruiter or hiring manager**, I want to read a concise overview of the candidate's background, engineering focus, and core technical stack, so that I can evaluate alignment with Web Development and QA/SDET roles.

```gherkin
Feature: About page
  Scenario: Visitor reads candidate profile
    Given I navigate to "/sobre-mi"
    Then I see a clear summary of Web Development and QA automation focus
    And I see structured technical competencies
```

## US-06 — Contact Candidate Directly

**Traces to:** `FR-06`

> As a **recruiter**, I want frictionless contact options (email, LinkedIn, GitHub) without broken forms, so that I can reach out immediately.

```gherkin
Feature: Contact page
  Scenario: Recruiter accesses direct contact links
    Given I navigate to "/contacto"
    Then I see a "mailto:" link, a GitHub link, a LinkedIn link, and a CV link
    And external links open safely with rel="noopener noreferrer"
```

## US-07 — Keyboard & Assistive Technology Navigation

**Traces to:** `FR-07`, `NFR-02`

> As a **user relying on keyboard or screen-reader navigation**, I want semantic landmarks, a skip link, clear focus indicators, and zero WCAG 2.1 AA serious/critical issues across every page, so that I can navigate the portfolio effortlessly.

```gherkin
Feature: Accessibility compliance
  Scenario: Automated accessibility audit across all MVP routes
    Given I visit each MVP route
    Then the page has a skip-to-content link, header, nav, main, and footer landmarks
    And axe-core reports zero serious or critical WCAG 2.1 AA violations
```

## US-08 — Fast, Discoverable Static Delivery

**Traces to:** `FR-08`, `NFR-01`, `NFR-03`

> As a **tech lead auditing site quality**, I want the site to achieve Lighthouse scores `>= 95` across Performance, Accessibility, Best Practices, and SEO with valid metadata, sitemap, and `robots.txt`, so that the portfolio itself proves production quality standards.

```gherkin
Feature: Performance and SEO baseline
  Scenario: Lighthouse CI audits built site
    Given the static site is built and served locally
    When Lighthouse CI runs against the core routes
    Then Performance, Accessibility, Best Practices, and SEO scores are all >= 95
    And "/robots.txt" and "/sitemap-index.xml" exist in the build output
```
