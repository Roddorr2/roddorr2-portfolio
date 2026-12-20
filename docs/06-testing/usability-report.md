# Usability Validation Report (5-Person Moderated Think-Aloud)

> **Status:** Protocol ready — pending execution against the live Cloudflare Pages preview URL before promoting `v0.1.0` to final launch. No participant results are fabricated.

## 1. Study Protocol

- **Method:** Moderated, concurrent think-aloud usability test (`~10–15 min` per session).
- **Target Sample:** `5` participants — mix of desktop (`2–3`) and mobile phone (`2–3`), including **at least 1 non-technical participant** to simulate a non-engineering recruiter.
- **Environment:** Production-like Cloudflare Pages preview URL (no hints or coaching during tasks).

### Core Tasks

| Task ID | Prompt Given to Participant                                                                                                                            | Success Criteria                                                                                                     |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| **T1**  | _"Imagine you are reviewing this candidate for a Web Dev / QA role. Find the project you think best proves their technical strength and tell me why."_ | Navigates to `/proyectos` and opens a case study cleanly within `<= 60s`, able to summarize key technical decisions. |
| **T2**  | _"Find how to contact the candidate directly."_                                                                                                        | Locates email / LinkedIn / GitHub on `/contacto` or footer within `<= 30s` without hesitation.                       |
| **T3**  | _"Download or open the candidate's CV."_                                                                                                               | Opens `/cv.pdf` from header, About, Contact, or footer within `<= 20s`.                                              |

## 2. Nielsen Severity Scale

- **0:** Not a usability problem
- **1:** Cosmetic — fix only if extra time is available
- **2:** Minor — low priority fix
- **3:** Major — important to fix, high priority
- **4:** Catastrophic — imperative to fix before release

## 3. Session Results (Record Real Sessions Here)

| Participant | Profile                    | Device / OS           | T1 (Strongest Project) | T2 (Contact)    | T3 (CV)         | Optional SUS (0–100) | Notes                 |
| ----------- | -------------------------- | --------------------- | ---------------------- | --------------- | --------------- | -------------------- | --------------------- |
| **P1**      | Non-tech (recruiter proxy) | _TBD (Mobile)_        | _Pass/Fail · s_        | _Pass/Fail · s_ | _Pass/Fail · s_ | _TBD_                | _Record observations_ |
| **P2**      | Tech / Dev                 | _TBD (Desktop)_       | _Pass/Fail · s_        | _Pass/Fail · s_ | _Pass/Fail · s_ | _TBD_                | _Record observations_ |
| **P3**      | QA / Engineering           | _TBD (Desktop)_       | _Pass/Fail · s_        | _Pass/Fail · s_ | _Pass/Fail · s_ | _TBD_                | _Record observations_ |
| **P4**      | General user               | _TBD (Mobile)_        | _Pass/Fail · s_        | _Pass/Fail · s_ | _Pass/Fail · s_ | _TBD_                | _Record observations_ |
| **P5**      | Tech / Recruiter           | _TBD (Tablet/Mobile)_ | _Pass/Fail · s_        | _Pass/Fail · s_ | _Pass/Fail · s_ | _TBD_                | _Record observations_ |

## 4. Issues Identified & Tracked Fixes

| Issue ID | Task  | Observation                          | Severity (0–4) | Planned / Applied Fix | Linked Issue / PR |
| -------- | ----- | ------------------------------------ | -------------- | --------------------- | ----------------- |
| _UX-01_  | _TBD_ | _To be populated from real sessions_ | _0–4_          | _TBD_                 | _#n_              |
