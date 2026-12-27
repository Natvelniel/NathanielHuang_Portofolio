# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# THE CURIOUS BUILDER
## Complete Portfolio Website Redesign & Implementation Specification

| Document Information | Details |
|---|---|
| Product Name | The Curious Builder |
| Product Type | Personal Portfolio Website |
| Owner | Nathaniel Christian Susanto |
| Product Category | Personal Branding / Developer Portfolio |
| Primary Design Direction | Immersive Editorial × Spacious Cinematic |
| Document Version | 1.0 |
| Status | Implementation Specification |
| Primary Audience | Recruiters, hiring managers, developers, collaborators, and professional connections |
| Primary Objective | Present a distinctive personal identity, demonstrate verified capabilities, showcase real projects, and communicate intellectual curiosity |

---

# 0. MASTER INSTRUCTIONS FOR THE AI AGENT

You are responsible for auditing, redesigning, implementing, and validating the complete website described in this document.

This document is the primary source of truth for the project.

Follow its requirements carefully.

## 0.1 Your Responsibilities

You must operate as a combination of:

- Senior product designer.
- Digital art director.
- UX researcher.
- Interaction designer.
- Motion designer.
- Senior frontend engineer.
- Accessibility reviewer.
- Performance engineer.

Your task is not simply to generate attractive frontend code.

You must produce a complete, coherent, responsive, accessible, performant, and professionally credible personal portfolio website.

## 0.2 Priority Rules

When making decisions, follow this priority order:

1. Factual accuracy.
2. Functional correctness.
3. User experience and accessibility.
4. Visual consistency.
5. Performance.
6. Motion and decorative effects.

Visual effects must never compromise the higher priorities.

## 0.3 Mandatory Behavioral Rules

You MUST:

- Inspect the existing repository before changing anything.
- Understand the current architecture before selecting implementation technologies.
- Preserve working functionality unless there is a clear reason to replace it.
- Verify project details against actual source code or working applications.
- Use real project screenshots and real assets whenever available.
- Clearly distinguish implemented features from planned or experimental features.
- Build reusable and maintainable components.
- Implement responsive layouts intentionally.
- Test the actual website after implementation.
- Fix major issues before declaring completion.
- Follow the approved visual direction consistently.

You MUST NOT:

- Invent personal achievements.
- Invent project metrics.
- Invent project technologies.
- Invent project functionality.
- Invent testimonials.
- Invent email addresses.
- Present planned features as completed features.
- Replace the existing framework without justification.
- Generate generic placeholder content and leave it in production.
- Add unnecessary dependencies.
- Implement animations merely to make the website look complicated.
- Treat this PRD as permission to ignore existing project constraints.

## 0.4 Handling Missing Information

When information is unavailable:

1. Inspect the repository and available project assets.
2. Search existing project documentation.
3. Check available public project links when relevant.
4. Determine whether the information can be verified.
5. If it cannot be verified, omit it or use an explicitly labeled temporary placeholder.

Never guess.

Maintain a `CONTENT_VERIFICATION.md` file documenting:
- Information that has been verified.
- Information that remains unverified.
- Content omitted because evidence is unavailable.
- Assets that still need to be supplied.
- Any assumptions that require owner approval.

Do not block the entire implementation because a nonessential detail is missing.

---

# 1. PRODUCT OVERVIEW

## 1.1 Product Description

The Curious Builder is a personal portfolio website belonging to Nathaniel Christian Susanto.

It is designed to communicate the identity, capabilities, projects, experiences, and intellectual interests of an Information Systems student who explores technology and turns curiosity into tangible work.

The website must present a balanced identity between:

- Software development.
- Analytical thinking.
- Product-oriented problem solving.
- Technology exploration.
- Continuous learning.

The website should not look like a conventional student portfolio or a generic developer template.

It should feel like a carefully art-directed digital experience.

## 1.2 Brand Identity

**Brand Name:**

The Curious Builder

**Personal Name:**

Nathaniel Christian Susanto

**Primary Tagline:**

Curious by Nature. Building with Purpose.

**Professional Positioning:**

Software & Product Builder.

**Academic Background:**

Information Systems student at Universitas Kristen Duta Wacana (UKDW), Yogyakarta.

**Concentration:**

Data Analytics.

## 1.3 Brand Philosophy

The central idea behind the brand is:

Curiosity leads to exploration. Exploration develops understanding. Understanding becomes the foundation for building something meaningful.

This philosophy should be reflected in the website's information architecture, visual composition, interaction design, and storytelling.

The website should communicate that the owner is not limited to one technology or discipline.

However, intellectual curiosity must not be confused with professional expertise.

Personal interests must be presented honestly as personal interests.

## 1.4 Product Vision

Create a personal portfolio that feels like an immersive digital editorial experience rather than a traditional collection of profile sections.

The experience should communicate personality and professional credibility simultaneously.

Visitors should be able to understand the owner's identity, inspect actual projects, evaluate capabilities, and find contact information without unnecessary effort.

---

# 2. PRODUCT OBJECTIVES

## 2.1 Primary Objectives

The website must:

1. Establish a recognizable personal brand.
2. Introduce Nathaniel and his professional positioning.
3. Showcase two primary projects: Vecta and Patawi BrewSpace.
4. Demonstrate verified technical capabilities.
5. Present organizational and leadership experience.
6. Communicate intellectual curiosity beyond software development.
7. Provide professional contact channels.
8. Deliver a memorable and sophisticated browsing experience.

## 2.2 Secondary Objectives

The website should:

- Demonstrate product thinking.
- Show the ability to build real applications.
- Communicate analytical and problem-solving interests.
- Support internship and entry-level job applications.
- Support future professional opportunities.
- Act as a central destination for GitHub and LinkedIn visitors.

## 2.3 Success Criteria

A successful visitor should be able to understand the following within approximately 30 seconds:

- Who is Nathaniel?
- What does he focus on?
- What has he built?
- What capabilities does he have?
- How can he be contacted?

The website should also encourage interested visitors to inspect the project case studies.

## 2.4 Non-Goals

The website is NOT intended to become:

- A SaaS product.
- A social media platform.
- A personal blog platform.
- A newsletter platform.
- A CMS.
- An online course platform.
- A chatbot interface.
- A complex interactive game.
- A developer dashboard.

Do not introduce these features unless explicitly requested in a future scope revision.

---

# 3. TARGET AUDIENCE

## 3.1 Primary Audience

### Recruiters and Hiring Managers

They want to quickly understand:

- The candidate's identity.
- Technical capabilities.
- Project experience.
- Practical contributions.
- Professional maturity.
- Contact information.

Design implication:

The website must communicate credibility quickly.

Do not hide essential information behind complex interactions.

### Developers and Technical Professionals

They may want to inspect:

- Technical stacks.
- Project architecture.
- Implementation decisions.
- Code repositories.
- Development approaches.
- Technical challenges.

Design implication:

Project case studies must contain meaningful technical information.

### Potential Collaborators

They may be interested in:

- Shared interests.
- Project ideas.
- Technical experimentation.
- Intellectual exploration.
- Opportunities to collaborate.

Design implication:

The website should communicate personality without becoming overly informal.

## 3.2 Secondary Audience

- University peers.
- Academic connections.
- Technology enthusiasts.
- Product builders.
- Professional communities.

---

# 4. DESIGN DIRECTION AND ART DIRECTION

## 4.1 Primary Design Direction

**IMMERSIVE EDITORIAL × SPACIOUS CINEMATIC**

This is the approved design direction.

The website should combine:

- Contemporary editorial design.
- Premium creative studio aesthetics.
- Cinematic storytelling.
- Expressive typography.
- Spacious compositions.
- Purposeful motion.
- Asymmetrical layouts.

The result should feel sophisticated, intentional, and distinctive.

## 4.2 Visual Characteristics

### Typography-Driven Composition

Typography must function as both content and visual composition.

Use:

- Oversized headings.
- Strong typographic hierarchy.
- Expressive line breaks.
- Contrasting font weights.
- Carefully controlled letter spacing.
- Variable text scales.
- Interesting text alignment.

Avoid making every section use the same heading style.

### Spacious Layouts

Use negative space intentionally.

Do not fill every viewport with cards, badges, borders, and decorative objects.

Whitespace is an important visual element.

### Asymmetrical Composition

Explore:

- Offset columns.
- Uneven image-to-text ratios.
- Full-width visual elements.
- Overlapping compositions.
- Different section widths.
- Editorial image placements.

Do not force all sections into a standard two-column layout.

### Cinematic Visual Hierarchy

Each section should have a clear visual focal point.

A visitor should understand the main subject of a viewport without having to inspect every element.

### Visual Variety

Each section should have a distinct composition.

However, visual variety must not destroy the consistency of the overall brand.

## 4.3 Color Direction

The color palette is intentionally open.

Do not automatically reuse the previous dark navy and cobalt blue identity.

Do not assume that a dark-first interface is mandatory.

Explore possible color directions before committing.

Suggested exploration:

**Warm Editorial**
- Warm white.
- Off-white.
- Charcoal.
- Muted earthy accents.

**Contemporary Minimal**
- Neutral surfaces.
- High contrast.
- One expressive accent color.

**Expressive Editorial**
- More adventurous color combinations.
- Contrasting visual sections.
- Strong typographic compositions.

**Cinematic Contrast**
- Alternating light and dark sections.
- Dramatic image treatments.
- Carefully controlled contrast.

These are alternative exploration directions, not mandatory simultaneous themes.

The selected palette must support the content and typography.

Do not select colors solely because they are currently popular.

No fixed hexadecimal color values are prescribed by this PRD.

The design agent must establish the final palette during the art direction phase.

## 4.4 Typography Selection

Typography must be selected based on the approved visual direction.

Explore combinations such as:

- Contemporary sans-serif for body text.
- Expressive display typeface for major headings.
- Optional serif accent for editorial contrast.

Possible font families to evaluate include:

- Inter.
- Manrope.
- DM Sans.
- Space Grotesk.
- Instrument Serif.
- Sora.
- Other suitable typefaces.

These are candidates, not mandatory selections.

Check licensing and font availability before implementation.

Do not use too many font families.

Recommended maximum:

- One primary sans-serif family.
- One optional display or serif family.

## 4.5 Image Direction

Images should be treated as important visual assets.

Prioritize:

- Actual application screenshots.
- Actual project interfaces.
- Real visual materials.
- Carefully selected editorial imagery where appropriate.

Do not use generic AI-generated images to represent actual projects.

Do not fabricate application screenshots.

Temporary placeholders are acceptable during development only if clearly marked and replaced before launch.

## 4.6 Prohibited Visual Patterns

Avoid:

- Generic SaaS landing pages.
- Repetitive bento grids.
- Repetitive project cards.
- Excessive glassmorphism.
- Generic dark cyberpunk themes.
- Unnecessary neon gradients.
- Random particle backgrounds.
- Generic floating 3D spheres.
- Excessive blur.
- Unnecessary decorative grids.
- Excessive border usage.
- Decorative code snippets without informational value.
- Generic AI illustrations.
- Unnecessary cursor gimmicks.

The website should not look like a template generated from a generic developer portfolio prompt.

---

# 5. MOTION DESIGN SPECIFICATION

Motion design is a core part of the experience.

It must be planned as a system, not added randomly after the layout is complete.

## 5.1 Motion Philosophy

Motion should serve at least one of these purposes:

1. Establish visual hierarchy.
2. Reveal content.
3. Communicate transitions.
4. Create depth.
5. Reinforce storytelling.
6. Provide interaction feedback.

If an animation does none of these, remove it.

## 5.2 Hero Motion

The hero should establish the visual identity immediately.

Potential techniques:

### Kinetic Typography

- Text enters through staggered animation.
- Words reveal individually.
- Lines shift or scale subtly.
- Headline elements may overlap intentionally.
- Motion should feel deliberate rather than random.

### Image Mask Reveal

- Images appear through clipping masks.
- Visuals expand from cropped compositions.
- Layered reveals create a cinematic entrance.

### Optional Interactive Visual

A visual focal point may use:
- Abstract 3D objects.
- Depth-based movement.
- Pointer-responsive interaction.
- Subtle parallax.

3D is optional.

Do not create a meaningless 3D object just to demonstrate Three.js.

## 5.3 Scroll-Driven Motion

Possible techniques:

### Pinned Storytelling

A section stays visually anchored while its internal content changes.

Use for:
- About storytelling.
- Selected project presentations.
- Sequential narrative sections.

Do not pin every section.

### Image Scaling

Images gradually scale or expand during scroll.

Use for:
- Project showcases.
- Large editorial visuals.
- Section transitions.

### Multi-Layer Parallax

Separate foreground and background movement.

Use carefully.

Avoid excessive movement that makes content difficult to read.

### Horizontal Transitions

Horizontal movement may be used for selected project sequences.

Do not convert the entire website into a horizontal scrolling experience.

### Progressive Reveal

Use combinations of:
- Clip-path reveals.
- Vertical translation.
- Opacity transitions.
- Scale transitions.
- Staggered text.

Do not use the exact same entrance animation on every element.

## 5.4 Project Motion

Project presentations should include:

- Image reveals.
- Layered screenshot transitions.
- Fullscreen expansion where appropriate.
- Typography transitions.
- Hover feedback.
- Case study navigation transitions.

The motion should help visitors understand the product.

## 5.5 Micro-Interactions

Implement selected interactions:

- Animated buttons.
- Smooth underline transitions.
- Subtle image transformations.
- Navigation state transitions.
- Interactive project previews.
- Focus and hover states.
- Optional magnetic button movement.

Custom cursor effects are optional.

Do not replace standard browser usability with custom interaction behavior.

## 5.6 Motion Intensity

Use different motion intensities.

| Section | Motion Intensity |
|---|---|
| Hero | High |
| About | Medium |
| Projects | High |
| Expertise | Low to Medium |
| Experience | Medium |
| Exploration | Medium |
| Contact | Low |

This contrast is intentional.

Not every section should be visually active.

## 5.7 Scroll Behavior

Native vertical scrolling is mandatory as the default interaction model.

Do not globally hijack wheel or touch scrolling.

Pinned sections must:
- Have predictable duration.
- Have a clear exit.
- Work on touch devices.
- Avoid trapping the visitor.
- Provide a reduced-motion alternative.

Lenis is optional, not required.

If implemented, it must not interfere with browser navigation, accessibility, or touch scrolling.

## 5.8 Reduced Motion

Respect `prefers-reduced-motion`.

When reduced motion is enabled:
- Remove unnecessary parallax.
- Disable large movement sequences.
- Avoid forced pinned transitions.
- Preserve content visibility.
- Use simpler opacity or static transitions where appropriate.

All essential information must remain available.

---

# 6. INFORMATION ARCHITECTURE

## 6.1 Main Routes

Required:

- `/` - Homepage.
- `/projects/vecta` - Vecta case study.
- `/projects/patawi-brewspace` - Patawi BrewSpace case study.

Optional routes:

- A custom not-found page.
- A dedicated resume route only if a verified resume file exists and there is a clear reason to implement it.

Do not create unnecessary pages.

## 6.2 Homepage Section Order

Recommended order:

1. Hero.
2. About / Exploration.
3. Selected Works.
4. Expertise.
5. Experience & Leadership.
6. Beyond Code / Intellectual Exploration.
7. Certifications.
8. Contact.
9. Footer.

The exact visual layout may vary based on art direction.

However, all required content must remain discoverable.

## 6.3 Navigation

Navigation should contain only essential destinations.

Suggested links:

- Home.
- About.
- Works.
- Expertise.
- Experience.
- Contact.

Navigation requirements:

- Floating or refined sticky behavior.
- Clear active state.
- Responsive mobile behavior.
- Smooth section navigation.
- Keyboard accessibility.
- Visible focus states.

Avoid oversized glassmorphism navigation bars.

---

# 7. DETAILED SECTION REQUIREMENTS

# 7.1 HERO SECTION

## Objective

Establish personal identity and create a memorable first impression.

## Required Content

Name:
Nathaniel Christian Susanto.

Brand:
The Curious Builder.

Tagline:
Curious by Nature. Building with Purpose.

Positioning:
Software & Product Builder.

Academic context:
Information Systems student at Universitas Kristen Duta Wacana (UKDW), with a concentration in Data Analytics.

Primary CTA:
Explore My Work.

Secondary CTA:
About Me or Contact.

## Design Requirements

- Strong typographic composition.
- Clear visual focal point.
- Spacious layout.
- Distinctive hero image or visual element.
- High-quality entrance motion.
- Clear CTA hierarchy.

Do not use a generic centered developer hero unless justified by the selected art direction.

Do not put too much biography in the hero.

## Acceptance Criteria

- Identity is immediately understandable.
- Tagline is readable.
- Main CTA is visible.
- Hero composition works on desktop and mobile.
- Motion does not delay content visibility unnecessarily.

# 7.2 ABOUT / EXPLORATION SECTION

## Objective

Introduce the person behind the work.

## Required Information

- Information Systems student.
- Universitas Kristen Duta Wacana.
- Data Analytics concentration.
- Interest in software development.
- Interest in analytical thinking.
- Curiosity about technology and intelligent systems.
- Interest in human behavior and broader social topics.

## Narrative Direction

The section should communicate an exploratory mindset.

It should not read like a conventional resume biography.

Use concise paragraphs and meaningful typographic hierarchy.

## Design Requirements

- Editorial composition.
- Asymmetrical layout.
- Text transitions.
- Optional image or abstract visual.
- Moderate scroll interaction.

## Acceptance Criteria

- Personal identity is communicated.
- Academic background is accurate.
- Professional positioning remains credible.
- Personal interests are not confused with formal qualifications.

# 7.3 SELECTED WORKS SECTION

## Objective

Demonstrate actual development experience through real projects.

This is a high-priority section.

Only two primary projects are approved for this version.

Do not add invented projects.

## PROJECT A: VECTA

Repository:
https://github.com/Natvelniel/Vecta

Project Type:
Individual Project.

Product Category:
Career Intelligence Application.

Platform:
Desktop and Android/mobile, subject to verification of current platform implementation.

Product Concept:

Vecta is a local-first career intelligence application designed to help users explore job opportunities, understand skill requirements, evaluate job compatibility, and manage their career application process.

## Known Technical Ecosystem

The repository documentation identifies the following technologies:

- Tauri 2.
- Rust.
- SQLite.
- Vue 3.
- TypeScript.
- Optional Python/FastAPI scraper worker.
- Multilingual embeddings.
- Optional Gemini API integration through BYOK.

Verify actual repository implementation before publishing.

Do not imply that every technology runs identically on all platforms.

## Documented Capabilities

Potential capabilities include:

- Job discovery and scraping.
- Skill extraction and taxonomy.
- Semantic job matching.
- Skill gap analysis.
- Job posting red-flag detection.
- CV management.
- ATS-oriented CV generation.
- Application tracking.
- Optional AI-assisted career workflows.

CRITICAL:

These are documented product capabilities, not automatic proof that every feature is complete.

Inspect the current implementation.

Classify each feature as:

- Implemented.
- Partially implemented.
- Experimental.
- Planned.

Only represent verified implementation status as fact.

## Project Showcase Content

Display:

- Vecta name.
- Concise product description.
- Project category.
- Platform information.
- Verified technology stack.
- Verified development contribution.
- Real screenshots.
- GitHub link.
- Case study link.

## Project Case Study Structure

Route:
`/projects/vecta`

Required subsections:

1. Project Overview.
2. Problem Context.
3. Product Goals.
4. Core Features.
5. Technical Architecture.
6. Technology Stack.
7. Development Process.
8. Challenges and Decisions.
9. Current Implementation Status.
10. Future Improvements, only where documented.
11. Repository Link.

Do not invent user research, market validation, business outcomes, or performance metrics.

If information is unavailable, omit it.

## PROJECT B: PATAWI BREWSPACE

Live Application:
https://patawi-brewspace-app.vercel.app/

Project Type:
Fullstack Web Application.

Product Category:
Coffee Ordering Application.

## Product Concept

A web application for ordering coffee products, including coffee beans.

## Previously Documented Functionality

Potential features include:

- Product catalog.
- Product search.
- Product filtering.
- Shopping cart.
- Ordering.
- Order tracking.
- Customer profile.
- Favorites.
- B2B membership.

These must be verified against the live application and source code before publication.

## Technology Stack

CURRENT STATUS: UNVERIFIED.

Do not assume the framework, programming languages, database, or infrastructure.

Inspect the repository and project configuration if available.

If the stack cannot be verified, omit the technology stack.

## Showcase Content

Display:

- Project name.
- Product description.
- Project category.
- Verified features.
- Verified contribution.
- Real screenshots.
- Live application link.
- Case study link.

## Project Case Study

Route:
`/projects/patawi-brewspace`

Suggested structure:

1. Project Overview.
2. Product Context.
3. Application Features.
4. Development Contribution.
5. Technical Implementation, only if verified.
6. Challenges and Decisions, only if documented.
7. Live Application Link.

Do not invent transaction counts, users, revenue, or business impact.

# 7.4 EXPERTISE SECTION

## Objective

Present technical capabilities honestly and clearly.

Do not make the owner appear more experienced than the available evidence supports.

## Candidate Skill Inventory

Verify every skill before publication.

### Programming Languages

- C#.
- PHP.
- Rust.
- TypeScript.
- JavaScript.

### Backend Development

- Laravel.
- Python.
- FastAPI.

### Frontend Development

- Vue 3.
- JavaScript.
- TypeScript.

### Databases

- SQLite.
- MySQL.
- Oracle RDBMS.

### Application Development

- Tauri 2.

### Tools

- Git.
- GitHub.
- Visual Studio.
- Visual Studio Code.
- Figma.

### AI Integration

- Gemini API.
- BYOK integration.
- AI application integration.

## Skill Classification

Use three categories:

**Used in Projects**

Skills directly used in verifiable projects.

**Familiar**

Skills the owner has worked with but does not claim advanced proficiency in.

**Currently Exploring**

Technologies and concepts being actively explored.

Do not assign arbitrary numerical proficiency percentages.

Do not create fake skill progress bars.

## Design Requirements

- Clear categorization.
- Editorial layout.
- Strong typography.
- Subtle interactions.
- Easy scanning.
- No repetitive colorful skill cards.

# 7.5 EXPERIENCE & LEADERSHIP

## Objective

Communicate organizational experience, coordination, and leadership.

## Approved Experience Inventory

### OKAP 2026

Role:
Chairperson, HMSI.

Known responsibilities:
- Led an 11-member committee.
- Organized an orientation program.
- Program involved more than 40 new students.

Verify the dates and figures before publishing.

### MASASI 2026

Role:
Program Lead.

Known responsibilities:
- Managed recruitment.
- Coordinated interview processes.

Previously documented applicant information:
- Six applicants.
- All accepted.

Verify before publication.

### ISCD 2026

Role:
Steering Committee.

Responsibilities:
- Monitoring.
- Assessment.
- Feedback.
- Oversight.

Important:
The role did not involve taking over operational responsibilities.

### Sysfest 2026

Role:
Steering Committee.

Responsibilities:
- Monitoring.
- Evaluation.
- Feedback.
- Oversight.

### ISCD 2025

Role:
Master of Ceremony & Event Division.

Known responsibilities:
- Event concept.
- Rundown preparation.
- Cue cards.
- MC responsibilities.
- Coordination.

### HMSI

Role:
Anggota Sosial Mahasiswa.

Show only the verified role title until additional responsibilities are documented.

## Design Requirements

- Editorial timeline.
- Chronological organization.
- Clear role hierarchy.
- Progressive timeline animation.
- Responsive layout.
- Avoid repetitive experience cards.

Do not exaggerate responsibility or imply that oversight roles were operational leadership positions.

# 7.6 BEYOND CODE / INTELLECTUAL EXPLORATION

## Objective

Show intellectual curiosity beyond formal technical skills.

This section is an expression of personal interests.

It must not be presented as professional expertise.

## Topic Categories

### AI & Intelligent Systems

- Generative AI.
- Agentic AI.
- Multi-agent systems.
- AI-assisted software development.

### Human & Society

- Human behavior.
- Collective behavior.
- Social structures.
- Anthropology.

### Philosophy

- Epistemology.
- Ontology.
- Axiology.
- Existential philosophy.
- Philosophical perspectives on human experience and society.

## Design Requirements

- Experimental editorial composition.
- Strong typography.
- Interesting visual transitions.
- Clear topic hierarchy.
- Optional subtle interactive exploration.

Do not create fake publications or academic credentials.

Do not invent research achievements.

# 7.7 CERTIFICATIONS

## Objective

Provide supporting evidence of learning and training.

Potential certifications:

### Foundational C# with Microsoft

Verification URL:
https://freecodecamp.org/certification/nathanielchristiansusanto/foundational-c-sharp-with-microsoft

### Gemini Academy for Higher Education Training and Certification

Issuer information and certificate details must be verified from the original certificate.

Do not publish certificate IDs, dates, training hours, or other specific details without checking the original documentation.

## Design Requirements

- Minimal presentation.
- Clear issuer and title.
- Verification link where available.
- No oversized certificate cards.
- Certifications must remain secondary to projects.

If verification is unavailable, omit the entry until confirmed.

# 7.8 CONTACT SECTION

## Objective

Provide a clear and memorable way to connect.

## Verified Channels

GitHub:
https://github.com/Natvelniel

LinkedIn:
https://www.linkedin.com/in/nathaniel-christian-susanto/

Email:
Not yet verified.

Do not invent an email address.

If no verified email is available, omit the email CTA.

## Design Requirements

- Large closing typography.
- Minimal composition.
- Clear external links.
- Refined hover states.
- Memorable visual ending.

# 7.9 FOOTER

Include:

- The Curious Builder.
- Nathaniel Christian Susanto.
- GitHub.
- LinkedIn.
- Copyright information.

Do not add fake location, status, live clock, or availability indicators.

---

# 8. PROJECT CASE STUDY EXPERIENCE

## 8.1 General Principles

Case studies should provide meaningful technical and product information.

They should not become long marketing pages.

Each case study must have:

- Clear project identity.
- Strong visual opening.
- Concise overview.
- Verified screenshots.
- Structured information.
- Technical details where supported.
- Links to the actual project.

## 8.2 Visual Design

Use large screenshots and editorial compositions.

Potential techniques:

- Full-width product visuals.
- Layered screenshots.
- Image transitions.
- Split-screen information.
- Sticky project navigation.
- Section progress indicator.

Do not use fake interface mockups to represent the real application.

## 8.3 Navigation

Provide:

- Back to Home.
- Next Project, if appropriate.
- Repository or Live Demo CTA.
- Clear navigation to other sections.

---

# 9. USER EXPERIENCE REQUIREMENTS

## 9.1 General UX

The website must be easy to navigate despite its visual complexity.

Visitors must not need to understand animation behavior to access information.

Essential information must remain accessible through normal scrolling and navigation.

## 9.2 Information Accessibility

Do not hide critical project information exclusively behind hover effects.

Do not make text appear only after complex pointer interactions.

All essential content must be accessible on mobile.

## 9.3 Interaction Feedback

All interactive elements must provide clear feedback.

Examples:

- Buttons change state on hover and focus.
- Links have visible interaction states.
- Navigation indicates the active destination.
- External links are identifiable.
- Interactive project previews communicate clickability.

## 9.4 Navigation Behavior

- Navigation should be predictable.
- Anchor links should work.
- Browser back and forward behavior should remain functional.
- Route changes must not leave stale animation states.
- Page transitions must not interfere with navigation.

---

# 10. RESPONSIVE DESIGN SPECIFICATION

The website must be designed intentionally for desktop, tablet, and mobile.

## 10.1 Desktop

Priorities:

- Full editorial compositions.
- Oversized typography.
- Asymmetrical layouts.
- Large project visuals.
- Rich motion.
- Multi-layer compositions.

## 10.2 Tablet

Priorities:

- Rebalanced layout proportions.
- Proper typography scaling.
- Reduced animation complexity.
- Avoided content collisions.
- Functional navigation.

## 10.3 Mobile

Priorities:

- Vertical storytelling.
- Readable typography.
- Touch-friendly controls.
- Simplified motion.
- No hover dependency.
- No horizontal overflow.
- No broken pinned interactions.
- Proper image cropping.

Do not simply scale down the desktop interface.

Create mobile-specific compositions when needed.

## 10.4 Responsive Testing

Test at minimum:

- 1440px desktop.
- 1280px desktop.
- 1024px tablet landscape.
- 768px tablet.
- 390px mobile.
- 375px mobile.

These are testing viewports, not mandatory design breakpoints.

Select actual breakpoints based on layout behavior.

---

# 11. TECHNICAL ARCHITECTURE

## 11.1 Mandatory Repository Audit

Before implementation, inspect:

- `package.json`.
- Lock files.
- Existing framework.
- Routing system.
- Component architecture.
- CSS architecture.
- Existing UI libraries.
- Animation dependencies.
- Assets and media.
- Build scripts.
- Deployment configuration.
- Existing functionality.

Create a technical audit summary.

Do not replace the existing architecture merely because a different stack is fashionable.

## 11.2 Preferred Stack If a New Implementation Is Necessary

Only use this stack if the existing architecture is unsuitable or a migration is technically justified.

Potential stack:

| Layer | Preferred Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide |
| Complex Motion | GSAP |
| Scroll Animations | GSAP ScrollTrigger |
| UI Motion | Motion |
| 3D | Three.js, optional |
| Deployment | Vercel |

Do not install every technology automatically.

Choose dependencies according to actual requirements.

## 11.3 Architecture Principles

- Component-based architecture.
- Reusable layout primitives.
- Clear separation of content and presentation.
- Maintainable animation logic.
- Semantic HTML.
- Strict TypeScript where applicable.
- Minimal dependencies.
- No unnecessary backend.

## 11.4 Static Website Architecture

This portfolio does not require a backend by default.

Do not introduce:

- Database.
- Authentication.
- Admin dashboard.
- CMS.
- Server-side user accounts.
- Custom API services.

A static or statically generated website is sufficient unless a verified requirement demonstrates otherwise.

## 11.5 Suggested Project Organization

Adapt to the existing framework.

A possible structure:

```text
src/
  app/
    page.tsx
    projects/
      vecta/
        page.tsx
      patawi-brewspace/
        page.tsx

  components/
    layout/
      Navigation
      Footer
      SectionWrapper

    sections/
      Hero
      About
      SelectedWorks
      Expertise
      Experience
      Exploration
      Certifications
      Contact

    projects/
      ProjectShowcase
      ProjectHero
      ProjectDetails
      ProjectNavigation

    ui/
      Button
      Link
      Typography
      ImageReveal

  animations/
    hero
    scroll
    projects
    transitions

  content/
    profile
    projects
    experience
    skills
    certifications

  styles/
    globals.css

  lib/
    utils
    motion
```

This is a suggested organization.

Do not force it onto an existing project if a different structure is already working.

## 11.6 Content Separation

Where appropriate, store portfolio information separately from UI components.

Examples:

- Personal information.
- Projects.
- Skills.
- Organizational experience.
- Certifications.
- Social links.

This makes content verification and future updates easier.

---

# 12. PERFORMANCE REQUIREMENTS

The website must perform well on ordinary devices.

## 12.1 Core Web Vitals Goals

Target:

- LCP: <= 2.5 seconds.
- INP: <= 200 milliseconds.
- CLS: <= 0.1.

These are performance goals, not guaranteed outcomes.

Measure actual performance before claiming compliance.

## 12.2 Image Optimization

- Use appropriately sized images.
- Prefer modern image formats when supported.
- Lazy-load below-the-fold media.
- Avoid loading unnecessary high-resolution assets.
- Define image dimensions or aspect ratios.
- Prevent layout shifts.
- Use responsive image delivery where available.

## 12.3 Animation Performance

- Prefer transform and opacity animations.
- Avoid unnecessary layout-triggering animations.
- Avoid expensive continuous rendering loops.
- Avoid excessive WebGL usage.
- Clean up event listeners.
- Clean up animation instances.
- Prevent duplicate ScrollTrigger instances.
- Avoid animation initialization before required elements exist.
- Avoid excessive simultaneous animations.

## 12.4 Loading Strategy

The hero must become visible quickly.

Do not delay the entire website behind a decorative loading screen.

Avoid unnecessary preloader sequences.

If an intro animation is used, the user must still be able to access content promptly.

---

# 13. ACCESSIBILITY REQUIREMENTS

Accessibility is mandatory.

Implement:

- Semantic HTML.
- Correct heading hierarchy.
- Keyboard navigation.
- Visible focus states.
- Accessible link labels.
- Appropriate image alt text.
- Sufficient contrast.
- Reduced-motion support.
- Touch-friendly interactive targets.
- Proper form labels if forms exist.

Do not make essential information dependent on animation.

Do not create custom controls that break standard browser interaction.

Do not rely exclusively on color to communicate state.

---

# 14. SEO AND METADATA

Implement basic SEO.

Required:

- Page title.
- Meta description.
- Canonical URL where appropriate.
- Open Graph metadata.
- Social sharing preview.
- Favicon.
- Semantic content hierarchy.
- Appropriate image alt text.

Suggested homepage title:

`Nathaniel Christian Susanto | The Curious Builder`

Suggested description:

`Explore the projects, technical interests, and work of Nathaniel Christian Susanto, an Information Systems student focused on software development, analytical thinking, and product building.`

Do not include inaccurate claims in metadata.

If the production domain is unknown, do not invent it.

---

# 15. CONTENT MANAGEMENT AND VERIFICATION

## 15.1 Source of Truth

All personal and project information must be verified before publication.

Sources include:

- Existing repository.
- Project README files.
- Actual application behavior.
- Original certificates.
- Verified professional profiles.
- Owner-provided information.

## 15.2 Content Verification Table

Maintain a table similar to this:

| Content | Verification Status | Publication Rule |
|---|---|---|
| Name | Known | Publish |
| University | Known | Publish |
| Concentration | Known | Publish |
| Vecta technologies | Requires repository verification | Publish verified items |
| Vecta features | Requires implementation verification | Publish verified items |
| Patawi technologies | Unknown | Omit until verified |
| Patawi features | Requires application verification | Publish verified items |
| Organizational figures | Require confirmation | Verify first |
| Certification details | Require original certificates | Verify first |
| Email | Unknown | Omit |
| Project screenshots | Require actual assets | Use verified assets |

## 15.3 Content Integrity Rules

Never fabricate:

- Metrics.
- Awards.
- User counts.
- Revenue.
- Testimonials.
- Job titles.
- Responsibilities.
- Technical expertise.
- Project results.
- Performance benchmarks.

Do not turn a personal interest into a professional qualification.

---

# 16. DESIGN SYSTEM REQUIREMENTS

The design system should support the selected editorial direction.

It must be flexible enough to support different section compositions.

## 16.1 Design Tokens

Define reusable tokens for:

- Colors.
- Typography.
- Spacing.
- Layout widths.
- Border radius.
- Borders.
- Shadows.
- Motion duration.
- Easing.
- Responsive behavior.

Do not prescribe fixed token values before art direction is approved.

## 16.2 Typography Tokens

Define styles for:

- Display headings.
- Section headings.
- Project headings.
- Body text.
- Supporting text.
- Captions.
- Navigation.
- Buttons.

Use fluid typography where appropriate.

## 16.3 Layout Tokens

Define:

- Maximum content width.
- Editorial grid.
- Section spacing.
- Horizontal margins.
- Column behavior.
- Image aspect ratios.
- Mobile layout rules.

## 16.4 Motion Tokens

Define reusable motion conventions:

- Fast interaction feedback.
- Standard UI transition.
- Section reveal.
- Large visual transition.
- Scroll storytelling.
- Reduced-motion fallback.

Do not use arbitrary timing and easing for every animation.

---

# 17. IMPLEMENTATION PHASES

The project must be implemented in controlled phases.

Do not skip directly to full implementation.

## PHASE 1: REPOSITORY AUDIT

Tasks:

1. Inspect all relevant project files.
2. Identify the current framework.
3. Inspect dependencies.
4. Review current routes.
5. Inspect components.
6. Inspect styling.
7. Identify available assets.
8. Inspect current deployment.
9. Identify existing functionality.
10. Identify technical constraints.

Deliverables:

- Repository audit.
- Existing architecture summary.
- Asset inventory.
- Known issues.
- Technical recommendation.
- Content verification list.

Completion criteria:

The agent understands the existing implementation before making changes.

## PHASE 2: ART DIRECTION EXPLORATION

Tasks:

1. Develop at least two genuinely different visual directions.
2. Create visual references.
3. Explore color palettes.
4. Explore typography.
5. Establish homepage composition.
6. Establish section compositions.
7. Develop motion concepts.
8. Evaluate responsive behavior.

Deliverables:

- Moodboard or reference collection.
- Two visual direction proposals.
- Typography exploration.
- Color exploration.
- Homepage visual concept.
- Section layout concepts.
- Motion design proposal.
- Final recommended direction with rationale.

Completion criteria:

One coherent art direction is selected before full implementation.

Do not treat a color swap as a new direction.

## PHASE 3: DESIGN FOUNDATION

Tasks:

1. Define color tokens.
2. Define typography tokens.
3. Define layout grid.
4. Define spacing.
5. Define image treatment.
6. Define component behavior.
7. Define navigation.
8. Define motion conventions.
9. Define responsive rules.

Deliverables:

- Design system foundation.
- Component inventory.
- Layout specifications.
- Motion system specification.
- Responsive behavior specification.

Completion criteria:

The visual foundation is consistent and supports all required sections.

## PHASE 4: HOMEPAGE IMPLEMENTATION

Implementation order:

1. Global foundation.
2. Navigation.
3. Hero.
4. About.
5. Selected Works.
6. Expertise.
7. Experience.
8. Exploration.
9. Certifications.
10. Contact.
11. Footer.

Do not implement decorative motion before the basic layout is functional.

Completion criteria:

All homepage sections are present and usable.

## PHASE 5: PROJECT CASE STUDIES

Implement:

- Vecta case study.
- Patawi BrewSpace case study.

Requirements:

- Correct routing.
- Verified content.
- Real screenshots.
- Clear information hierarchy.
- Responsive layouts.
- External links.
- Navigation back to homepage.

Completion criteria:

Both project routes work and contain accurate information.

## PHASE 6: MOTION IMPLEMENTATION

Implement:

- Hero motion.
- Section reveals.
- Scroll storytelling.
- Project image transitions.
- Micro-interactions.
- Navigation interactions.
- Reduced-motion alternatives.

Completion criteria:

Animations are coherent, responsive, and purposeful.

## PHASE 7: RESPONSIVE REFINEMENT

Test:

- Desktop.
- Tablet.
- Mobile.

Fix:

- Text overflow.
- Image cropping.
- Layout collisions.
- Broken pinned sections.
- Navigation issues.
- Touch interaction problems.
- Horizontal scrolling.

Completion criteria:

All required content remains usable at target viewports.

## PHASE 8: QUALITY ASSURANCE

Test:

- All routes.
- All links.
- Navigation.
- Interactive components.
- Animations.
- Reduced-motion mode.
- Keyboard accessibility.
- Mobile interactions.
- Performance.
- Console errors.
- Broken assets.
- SEO metadata.

Completion criteria:

No known critical issues remain.

## PHASE 9: FINAL REVIEW

Prepare a final report documenting:

- Implemented sections.
- Implemented routes.
- Design decisions.
- Animation techniques.
- Technical changes.
- Verified content.
- Remaining limitations.
- Performance findings.
- Outstanding owner actions.

Do not claim completion if required sections or functionality are still missing.

---

# 18. ACCEPTANCE CRITERIA

The project is considered complete only when the following criteria are satisfied.

## 18.1 Visual Acceptance

- [ ] The website follows Immersive Editorial × Spacious Cinematic.
- [ ] The design is not a generic developer portfolio template.
- [ ] Typography has a clear hierarchy.
- [ ] Section layouts are visually varied.
- [ ] The color system is coherent.
- [ ] Whitespace is intentional.
- [ ] Project showcases are visually strong.
- [ ] Navigation is visually integrated.
- [ ] Mobile layouts are intentionally designed.

## 18.2 Motion Acceptance

- [ ] Hero has a distinctive entrance.
- [ ] Scroll transitions have a clear purpose.
- [ ] Project showcases have appropriate motion.
- [ ] Micro-interactions provide feedback.
- [ ] Animation timing is consistent.
- [ ] No unnecessary scroll hijacking exists.
- [ ] Reduced-motion behavior works.
- [ ] Mobile interactions remain usable.
- [ ] Animations do not obscure essential content.

## 18.3 Content Acceptance

- [ ] Personal information is accurate.
- [ ] Project information is verified.
- [ ] Vecta implementation status is accurately represented.
- [ ] Patawi technology stack is not invented.
- [ ] Skills are honestly classified.
- [ ] Organizational roles are accurate.
- [ ] Certification information is verified.
- [ ] No fabricated metrics exist.
- [ ] No placeholder email exists.
- [ ] Unverified content is omitted or clearly marked.

## 18.4 Functional Acceptance

- [ ] Homepage loads.
- [ ] Vecta case study loads.
- [ ] Patawi case study loads.
- [ ] Navigation works.
- [ ] All external links work.
- [ ] Buttons work.
- [ ] Browser navigation remains functional.
- [ ] Mobile navigation works.
- [ ] No critical console errors remain.
- [ ] No broken images remain.

## 18.5 Engineering Acceptance

- [ ] Code is maintainable.
- [ ] Components are reusable where appropriate.
- [ ] Animation logic is organized.
- [ ] No unnecessary dependencies exist.
- [ ] Responsive behavior is tested.
- [ ] Accessibility requirements are addressed.
- [ ] Performance is measured.
- [ ] Reduced-motion behavior is implemented.

---

# 19. OUT OF SCOPE

Do not build these features in this project:

- Blog.
- Newsletter.
- CMS.
- Admin dashboard.
- Authentication.
- User accounts.
- Database.
- Chatbot.
- AI assistant embedded in the portfolio.
- Live clock.
- Fake online status.
- Visitor counter.
- Fake testimonials.
- Mini-games.
- Unnecessary interactive experiments.
- Unrequested backend services.

These features are outside the current scope.

---

# 20. FINAL EXECUTION INSTRUCTIONS

Before starting any implementation, read this entire PRD.

Then execute the project in the following order:

1. Audit the existing repository.
2. Document the current architecture.
3. Verify available content and assets.
4. Develop two visual directions.
5. Recommend one direction.
6. Establish the design foundation.
7. Implement the homepage.
8. Implement project case studies.
9. Implement motion.
10. Refine responsive behavior.
11. Perform accessibility and performance testing.
12. Perform final quality assurance.
13. Deliver an implementation report.

Do not skip phases.

Do not silently replace the selected art direction with a generic template.

Do not start by installing dependencies.

Do not rewrite the entire application without understanding the existing codebase.

When a technical decision is necessary, explain the reason and choose the simplest solution that satisfies the requirements.

When information is missing, do not invent it.

When a design decision is uncertain, explore alternatives before committing.

---

# 21. FINAL PRODUCT PRINCIPLE

The Curious Builder is not intended to communicate:

"I know many programming languages."

It should communicate:

"I am curious about how things work, I explore different perspectives, I develop an understanding, and I turn that understanding into something tangible."

The website must make this philosophy visible through its content, visual composition, interactions, and storytelling.

**CURIOUS → EXPLORE → UNDERSTAND → BUILD → GROW**

Create a portfolio that feels intentional, memorable, technically credible, and unmistakably personal.

The final experience should feel like a carefully crafted digital publication rather than a conventional developer portfolio.

**Be ambitious with the art direction.  
Be disciplined with the implementation.  
Be honest with the content.  
Be intentional with every interaction.**