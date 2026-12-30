# ANIMATION.md
# THE CURIOUS BUILDER
## Motion Design & Animation Implementation Specification

**Document Type:** Implementation Specification  
**Version:** 1.0  
**Status:** Required  
**Parent Document:** `PRD.md`  
**Project:** The Curious Builder  
**Primary Design Direction:** Immersive Editorial × Spacious Cinematic

---

# 0. MASTER INSTRUCTIONS FOR THE IMPLEMENTATION AGENT

This document defines the required animation behavior for The Curious Builder portfolio website.

You MUST treat this document as an implementation specification, not optional visual inspiration.

The previous implementation was considered unsatisfactory because animation requirements were not translated into sufficiently complete interactions and visual transitions.

Your responsibility is to implement the motion experience described here with attention to:

1. Timing.
2. Sequencing.
3. Easing.
4. Scroll interaction.
5. Visual hierarchy.
6. Section-specific motion behavior.
7. Responsive behavior.
8. Accessibility.
9. Performance.
10. Consistency across the entire website.

## 0.1 Mandatory Reading

Before implementing anything:

- Read `PRD.md`.
- Read `ANIMATION.md` completely.
- Inspect the existing project structure.
- Identify the current animation libraries and dependencies.
- Inspect existing page sections and components.
- Identify which animations are already implemented.
- Identify incomplete, duplicated, conflicting, or missing animations.

Do not immediately replace the existing animation system.

First understand the current implementation and determine what needs to be corrected.

## 0.2 Implementation Rules

The following requirements are mandatory:

- Every major page section must have its own intentional motion behavior.
- Do not apply the same generic fade-up animation to every section.
- Do not treat animation as decoration added after layout implementation.
- Animations must reinforce the editorial storytelling.
- Scroll-based animations must respond naturally to the user's scroll position.
- Native browser scrolling must remain intact.
- Animations must not block access to content.
- Every important animation must have a mobile strategy.
- Every animation must respect `prefers-reduced-motion`.
- Do not introduce animation merely to make an element move.

**A completed implementation must satisfy the acceptance criteria in Section 12.**

---

# 1. MOTION DESIGN PHILOSOPHY

## 1.1 Core Direction

The animation language must support:

**Immersive Editorial × Spacious Cinematic**

The experience should feel like exploring a thoughtfully designed digital publication rather than navigating a conventional portfolio template.

The website should communicate curiosity, exploration, creation, and continuous learning through visual progression.

Motion should create a sense of:

- Depth.
- Continuity.
- Discovery.
- Spatial relationships.
- Visual hierarchy.
- Deliberate pacing.
- Narrative progression.

The website must feel alive, but not constantly moving.

## 1.2 Motion Principles

### Principle A: Motion Must Have a Purpose

Every animation must serve at least one purpose:

- Reveal information.
- Establish hierarchy.
- Connect two sections.
- Communicate interaction.
- Provide feedback.
- Create visual depth.
- Support storytelling.

If an animation does not serve a meaningful purpose, remove it.

### Principle B: Different Sections Need Different Motion Languages

Do not use one animation preset throughout the entire website.

For example:

- Hero: cinematic entrance and layered composition.
- About: editorial text revelation.
- Skills: structured sequential presentation.
- Projects: large-scale visual reveal.
- Experience: chronological progression.
- Exploration: subtle atmospheric movement.
- Contact: quiet and restrained closing transition.

### Principle C: Whitespace Is Part of the Animation

Do not fill every empty space with moving objects.

Large typography, empty space, and pauses between transitions are important parts of the visual experience.

The animation must complement the composition rather than compete with it.

### Principle D: Cinematic Does Not Mean Slow Everywhere

Use different motion speeds depending on the purpose.

Interactive feedback should be responsive.

Narrative transitions may take longer.

Large cinematic transitions should feel deliberate without making users wait unnecessarily.

### Principle E: Motion Must Preserve Spatial Continuity

Elements should appear to belong to the same visual environment.

Avoid unrelated effects that make every section feel like a separate template.

---

# 2. GLOBAL MOTION SYSTEM

## 2.1 Timing Tokens

Use the following timing ranges as the initial motion system.

| Token | Duration | Intended Usage |
|---|---:|---|
| Instant | 100–150ms | Small feedback and state changes |
| Fast | 150–250ms | Hover, buttons, navigation interactions |
| Standard | 250–450ms | Small reveals and interface transitions |
| Expressive | 450–700ms | Typography and content entrances |
| Cinematic | 700–1000ms | Major visual transitions |
| Extended | 1000–1600ms | Hero choreography and selected storytelling sequences |

These are reference ranges, not instructions to make every animation last the same amount of time.

Avoid long delays that prevent users from accessing content.

## 2.2 Easing System

Use easing according to the type of movement.

| Easing | Intended Usage |
|---|---|
| `power2.out` | Standard entrances |
| `power3.out` | Large editorial reveals |
| `power4.out` | Hero and major visual entrances |
| `power2.inOut` | Section transitions |
| `sine.inOut` | Subtle atmospheric motion |
| `expo.out` | Selected dramatic entrances |

Avoid excessive bounce, elastic movement, and exaggerated spring effects.

The overall motion should feel controlled, refined, and confident.

## 2.3 Movement Distance

Use restrained movement distances.

Recommended initial values:

- Small interface elements: 6–16px.
- Text entrances: 12–30px.
- Large visual elements: 20–60px.
- Layered parallax: 10–40px depending on viewport size.

Avoid large unnecessary translations that make content appear to fly into the screen.

## 2.4 Transform and Opacity

Prefer GPU-friendly properties:

- `transform`
- `opacity`

Use clipping and masking selectively.

Avoid repeatedly animating expensive properties such as:

- `width`
- `height`
- `top`
- `left`
- Large blur filters.
- Complex box shadows.
- Large-area background repainting.

Use `clip-path` and masks only when the visual benefit justifies their cost.

## 2.5 Staggering

Staggering should create a readable sequence.

Recommended stagger intervals:

- Small elements: 40–80ms.
- Text lines: 60–120ms.
- Large editorial components: 100–180ms.

Do not stagger every element independently.

Group related elements into meaningful animation sequences.

---

# 3. PAGE-LEVEL ANIMATION CHOREOGRAPHY

The following describes the intended motion behavior of each major section.

These behaviors are required. Exact implementation details may adapt to the existing component architecture, but the visual result must remain consistent with the specification.

# 3.1 HERO SECTION

**Motion Identity:** Cinematic Entrance

The hero must establish the visual identity of the website immediately.

It should feel spacious, expressive, and composed.

The entrance should reveal the page progressively rather than displaying every element simultaneously.

### Initial State

When the page first loads:

- Hero content begins in a controlled hidden state.
- Main headline begins slightly displaced vertically.
- Supporting text begins with reduced opacity.
- Navigation appears without a distracting entrance.
- The main visual focal point begins in a subtle secondary state.

Do not hide the entire page behind a long loading animation.

### Required Animation Sequence

**Phase 1: Initial Appearance**

Duration: approximately 300–450ms.

- Background and primary composition become visible.
- Navigation appears with a restrained opacity transition.
- No large dramatic movement.

**Phase 2: Headline Entrance**

Duration: approximately 700–1000ms.

- Reveal the main headline using line-based or word-based clipping.
- Each line should enter in a controlled sequence.
- Use vertical translation combined with opacity or clipping.
- Preserve the typography's original layout dimensions.

The headline should feel like an editorial title being revealed.

Do not animate individual characters unless there is a strong visual reason.

**Phase 3: Supporting Information**

Duration: approximately 400–600ms.

- Supporting description appears after the main headline begins.
- Professional descriptor and supplementary metadata appear with subtle staggering.
- Avoid excessive movement.

**Phase 4: Primary CTA**

Duration: approximately 300–450ms.

- Primary CTA becomes visible after the headline sequence.
- Secondary CTA follows with a small stagger.
- Interactive hover behavior becomes available immediately when the CTA is visible.

**Phase 5: Visual Focal Point**

Duration: approximately 900–1400ms.

If the hero contains a visual object, illustration, or abstract composition:

- Introduce it using controlled opacity and scale.
- Use subtle depth or rotation only if appropriate.
- The focal point must not overpower the headline.
- Avoid continuous high-frequency movement.
- Do not introduce a mandatory particle morph or shader effect.

The focal point may have a very subtle ambient animation after the initial entrance.

### Hero Scroll Behavior

As the user scrolls away from the hero:

- Hero content may gradually reduce opacity.
- The visual focal point may move at a different rate from the text.
- Background and foreground layers may create restrained depth.
- The next section should emerge naturally.

Avoid making the entire hero disappear abruptly.

Do not pin the hero for an unnecessarily long duration.

### Hero Acceptance Criteria

- [ ] Headline has a distinct reveal animation.
- [ ] Supporting information follows the headline.
- [ ] CTA elements have their own entrance sequence.
- [ ] Visual focal point has independent motion.
- [ ] Scroll transition feels continuous.
- [ ] The hero does not delay access to the rest of the website.
- [ ] The mobile version preserves the hierarchy without excessive movement.

---

# 3.2 ABOUT SECTION

**Motion Identity:** Editorial Text Revelation

This section introduces the person behind the portfolio.

The animation should emphasize reading and discovery.

It should not feel like a collection of unrelated animated cards.

### Required Animations

**A. Section Introduction**

When the section enters the viewport:

- Section label appears first.
- Main heading follows using a clipping or vertical reveal.
- Supporting content appears after the heading.

**B. Paragraph Revelation**

The main descriptive text should appear progressively.

Possible implementation:

- Paragraph-level reveal.
- Line-based reveal.
- Mask-based text reveal.

Choose the method that best preserves readability and responsive text wrapping.

Do not animate every character independently.

**C. Supporting Visual Elements**

If the section contains supporting imagery or decorative visual elements:

- Introduce them with a restrained opacity and scale transition.
- Use subtle parallax only when the layout supports it.
- Keep the text as the primary focal point.

### Scroll Behavior

The section should reveal itself as the user enters it.

Avoid pinning the entire About section.

The reading experience must remain natural.

### Acceptance Criteria

- [ ] Section heading uses a distinctive reveal.
- [ ] Body text appears progressively.
- [ ] Supporting visual elements do not compete with the content.
- [ ] The animation does not interfere with reading.

---

# 3.3 SKILLS SECTION

**Motion Identity:** Structured Sequential Presentation

The skills section should communicate technical exploration and capability through organized visual progression.

Avoid making it look like a dashboard full of animated percentage bars.

### Required Animations

**A. Section Heading**

- Reveal the heading using the editorial text animation.
- Supporting description follows with a subtle delay.

**B. Category Introduction**

Each skill category should appear in sequence.

For example:

1. Programming.
2. Backend Development.
3. Frontend Development.
4. Databases.
5. Tools and AI Integration.

The final category order must follow the actual content in `PRD.md`.

Each category should use a slightly different entrance offset or timing.

Do not animate every category identically if they appear in a structured sequence.

**C. Skill Items**

Skill names should appear using subtle opacity and position transitions.

Hover interactions should provide immediate feedback.

Examples:

- Slight color transition.
- Subtle scale change.
- Underline or border transition.
- Small background or surface change.

Do not use arbitrary percentage meters.

Do not animate skill proficiency levels because the portfolio does not establish quantified proficiency.

**D. Dividers and Decorative Lines**

If the layout uses editorial separators:

- Reveal them progressively.
- Use scale or clipping from one direction.
- Synchronize them with their corresponding categories.

### Acceptance Criteria

- [ ] Categories enter in a deliberate sequence.
- [ ] Skill items have responsive hover feedback.
- [ ] Dividers animate where visually appropriate.
- [ ] No fake proficiency indicators are introduced.
- [ ] The section remains readable without animation.

---

# 3.4 PROJECT SHOWCASE SECTION

**Motion Identity:** Cinematic Project Reveal

This is one of the most important sections of the entire website.

Projects are the strongest evidence of the user's actual technical work.

The showcase must receive more visual attention than ordinary content sections.

The project presentation should feel like entering a dedicated editorial feature.

### A. Project Introduction

When the section enters the viewport:

- Section label appears.
- Main heading is revealed.
- Supporting description follows.
- First project showcase begins its entrance.

### B. Project Showcase Entrance

Each project should have a large visual composition.

The visual container should be revealed through one of the following:

- Image mask reveal.
- Clipping transition.
- Controlled scale transition.
- Layered opacity reveal.

Use one dominant reveal technique per project.

Do not combine multiple dramatic effects without a clear reason.

### C. Project Image Behavior

When the project showcase becomes visible:

1. Reveal the image container.
2. Reveal the actual project screenshot inside the container.
3. Introduce supporting metadata.
4. Reveal project title.
5. Reveal description and technology information.
6. Introduce the project action.

The image should feel like a primary editorial object.

If the project image is large, a subtle internal scale transition may be used.

Do not use fake application screenshots.

Use genuine project screenshots or clearly marked temporary placeholders.

### D. Project Hover Interaction

On pointer hover:

- Image may scale slightly.
- Project container may transition its visual surface.
- Arrow or project action may move subtly.
- Metadata may change color or emphasis.

Suggested image scale range:

`1.00 → 1.025`

Avoid exaggerated zoom.

Avoid excessive card rotation or 3D tilt.

### E. Project Transition

When the user moves from one project to another:

- Maintain visual continuity.
- Use controlled vertical or horizontal progression.
- Avoid abruptly replacing the entire composition.
- Preserve the reading order.

The projects may use alternating image and text arrangements.

If the layout alternates, the animation should respect the direction of the composition.

For example:

- Project A: image enters from a restrained leftward direction.
- Project B: image enters from a restrained rightward direction.

This variation should support layout rhythm, not become a gimmick.

### F. Project Case Study Navigation

When opening a project detail page:

- Use a clear transition into the project page.
- The project title and visual may establish continuity between the overview and detail page.
- Do not introduce an artificial loading animation if navigation is already immediate.

### Acceptance Criteria

- [ ] Project section has a distinct entrance.
- [ ] Project images use a deliberate reveal technique.
- [ ] Titles and metadata have sequenced entrances.
- [ ] Project hover interactions provide meaningful feedback.
- [ ] Alternating layouts have corresponding directional motion.
- [ ] Project navigation feels continuous.
- [ ] Real project screenshots are used.

---

# 3.5 EXPERIENCE AND ORGANIZATION SECTION

**Motion Identity:** Chronological Progression

This section represents experience and organizational involvement.

The animation should communicate progression through time.

### Required Animations

**A. Timeline Introduction**

If the section uses a timeline:

- The timeline line should progressively appear.
- Use scale transformation from the appropriate origin.
- The line should follow the visual direction of the timeline.

**B. Timeline Items**

Each item should appear when its corresponding area enters the viewport.

Sequence:

1. Timeline marker.
2. Role or position.
3. Organization name.
4. Supporting description.
5. Date or metadata.

The entrance should be subtle and readable.

**C. Alternating Layouts**

If timeline items alternate between sides:

- Respect their respective entry directions.
- Avoid excessive horizontal translation.
- Preserve the timeline's visual balance.

**D. Scroll Behavior**

The timeline may progressively reveal its visual line as the user scrolls.

Do not force the user to scroll through pinned timeline items.

### Acceptance Criteria

- [ ] Timeline line reveals progressively.
- [ ] Timeline markers appear with their corresponding entries.
- [ ] Role and organization information follow a readable sequence.
- [ ] Scroll behavior remains natural.
- [ ] Mobile timeline behavior is adapted appropriately.

---

# 3.6 EXPLORATION SECTION

**Motion Identity:** Atmospheric and Reflective

This section represents intellectual curiosity and interests outside direct project execution.

It should feel visually different from the more structured Skills and Experience sections.

The motion should be slower, quieter, and more atmospheric.

### Required Animations

- Introduce the section using a restrained editorial reveal.
- Reveal the exploration themes progressively.
- Use subtle spatial movement where the composition supports it.
- Decorative elements may have slow ambient movement.
- Avoid continuously moving every object.

If the section uses abstract visual elements, their motion must remain secondary to the content.

### Ambient Motion

Optional ambient motion may include:

- Very subtle floating movement.
- Slow opacity changes.
- Minimal rotation.
- Gentle depth variation.

These effects must not distract from reading.

Avoid infinite animations that create unnecessary GPU usage.

### Acceptance Criteria

- [ ] The section has a calmer motion identity.
- [ ] Exploration themes appear progressively.
- [ ] Ambient motion remains subtle.
- [ ] Text remains the main source of information.

---

# 3.7 CONTACT SECTION

**Motion Identity:** Quiet Cinematic Closure

The contact section should feel like the conclusion of the website's narrative.

Do not introduce a dramatic final animation that competes with the contact information.

### Required Animations

- Reveal the section heading.
- Introduce supporting text.
- Reveal contact information and relevant links.
- Provide subtle hover feedback for interactive elements.
- Use a restrained transition into the footer.

The final section should feel deliberate and complete.

### Acceptance Criteria

- [ ] Contact heading has a clear entrance.
- [ ] Contact links have interactive feedback.
- [ ] Footer transition is visually coherent.
- [ ] No unnecessary decorative movement is introduced.

---

# 4. NAVIGATION AND GLOBAL INTERACTIONS

## 4.1 Floating Navigation

Navigation should feel refined and integrated into the page.

### Initial State

- Navigation appears in its intended position.
- Avoid an oversized entrance animation.
- Keep it immediately usable.

### Scroll State

As the user scrolls:

- Navigation may transition into a more compact form.
- Background treatment may become more defined.
- Shadow or border may appear subtly if needed.
- The active section indicator should update smoothly.

Do not make navigation resize dramatically.

Do not use a distracting glassmorphism effect simply because it is fashionable.

### Active Section Indicator

The active navigation item should have a clear visual state.

Possible implementations:

- Animated underline.
- Sliding indicator.
- Background transition.
- Subtle text color transition.

The indicator must move smoothly between navigation items.

### Navigation Hover

Use:

- Color transition.
- Underline reveal.
- Small position transition.
- Subtle opacity change.

Avoid large scale changes.

## 4.2 Buttons

All interactive buttons must provide visual feedback.

Required states:

- Default.
- Hover.
- Active/pressed.
- Focus-visible.
- Disabled, when applicable.

Suggested behavior:

**Hover**
- Background or border transition.
- Small arrow movement if present.
- Subtle text or icon transition.

**Pressed**
- Slight scale or position feedback.
- Immediate visual response.

**Focus**
- Clearly visible keyboard focus indicator.

Do not rely exclusively on hover because touch devices do not have conventional hover interaction.

## 4.3 Links

Links should have recognizable interaction feedback.

Examples:

- Underline reveal.
- Color transition.
- Arrow translation.
- Opacity transition.

The interaction must not hide the fact that an element is clickable.

## 4.4 Images

Interactive project images may use subtle hover transitions.

Avoid:

- Excessive zoom.
- Strong perspective rotation.
- Unnecessary image distortion.
- Cursor-following effects that interfere with usability.

---

# 5. SCROLL-BASED ANIMATION SYSTEM

## 5.1 General Rule

Native scrolling is mandatory.

The website must not hijack the browser's scroll behavior.

Scroll-based animations should respond to viewport position rather than requiring the user to follow a predefined sequence.

## 5.2 Trigger Strategy

Use viewport-based triggers for most section entrances.

Recommended behavior:

- Begin entrance when approximately 75–85% of the relevant element is still outside the viewport, depending on the section.
- Complete the entrance before the element becomes the primary reading focus.
- Avoid triggering too late.
- Avoid repeatedly replaying animations during small scroll movements.

The exact ScrollTrigger start positions should be tuned according to actual section height and layout.

## 5.3 Trigger Once vs. Reversible Animation

Use `once: true` or equivalent behavior for:

- Major text entrances.
- Project reveal sequences.
- Timeline entrances.
- Section introduction animations.

Use reversible scroll-linked behavior for:

- Parallax.
- Background movement.
- Hero scroll transformation.
- Selected decorative elements.

Do not make every animation replay whenever the user scrolls up and down.

## 5.4 Parallax

Parallax is optional and should be used selectively.

Suitable areas:

- Hero visual layers.
- Large project imagery.
- Selected decorative elements.
- Background composition.

Rules:

- Keep movement subtle.
- Avoid excessive depth differences.
- Avoid parallax on every section.
- Disable or reduce parallax on mobile when necessary.
- Respect reduced-motion preferences.

## 5.5 Pinning

Pinning is not the default interaction model.

Use it only when a specific composition genuinely requires a fixed visual relationship.

Do not pin:

- Every major section.
- Long paragraphs.
- Entire project lists.
- Timeline content unnecessarily.

Pinned sequences must never prevent users from accessing content normally.

---

# 6. RESPONSIVE MOTION BEHAVIOR

Animation must be designed for desktop, tablet, and mobile.

Do not simply scale desktop animation values down.

## 6.1 Desktop

Desktop may support:

- Layered entrances.
- Subtle parallax.
- Complex image masks.
- Richer stagger sequences.
- Larger spatial transitions.

However, performance must remain stable.

## 6.2 Tablet

Tablet should preserve the overall animation identity while reducing unnecessary complexity.

Potential adjustments:

- Reduce parallax distance.
- Reduce stagger count.
- Simplify layered transitions.
- Avoid excessive simultaneous movement.

## 6.3 Mobile

Mobile must prioritize readability, responsiveness, and performance.

Required adjustments:

- Reduce movement distances.
- Simplify complex clipping effects.
- Disable unnecessary parallax.
- Avoid hover-dependent interactions.
- Avoid large pinned sequences.
- Reduce simultaneous animated layers.
- Use simpler image reveal transitions where necessary.

Mobile should still feel intentionally designed.

It must not look like a static fallback of the desktop experience.

## 6.4 Breakpoint Awareness

Use the actual responsive breakpoints established by the project.

Do not create arbitrary breakpoints that conflict with the existing design system.

Animation values should adapt to the actual layout.

---

# 7. TECHNICAL IMPLEMENTATION GUIDELINES

## 7.1 Animation Library Strategy

First inspect the existing dependencies.

If the project already has a functioning animation system, reuse and improve it unless there is a documented technical reason to change.

If a new animation system is required, use the following priority:

**Primary choreography: GSAP + ScrollTrigger**

Suitable for:

- Complex entrance sequences.
- Scroll-linked animations.
- Timeline progression.
- Image masks.
- Layered visual choreography.
- Hero transitions.

**Component-level interaction: CSS Transitions or Existing Motion Library**

Suitable for:

- Buttons.
- Links.
- Navigation indicators.
- Hover feedback.
- Small interface transitions.

**Three.js**

Optional only.

Use it when a specific visual composition genuinely benefits from real-time 3D rendering.

It is not a mandatory dependency.

Do not introduce Three.js merely to make the website appear more sophisticated.

## 7.2 Avoid Animation Library Conflicts

Do not allow multiple libraries to control the same CSS transform property on the same element.

For example:

- GSAP controls the primary scroll animation.
- CSS controls a separate hover state on a child element.
- Avoid applying competing transforms to the same node.

Separate animation responsibilities by component or DOM layer.

## 7.3 Component Architecture

Animation logic should be reusable and maintainable.

Suggested structure:

```text
src/
  components/
    animations/
      RevealText
      RevealImage
      ScrollReveal
      ParallaxLayer
      StaggerGroup
      SectionTransition
      AnimatedDivider

    layout/
      Navigation
      Footer

    sections/
      Hero
      About
      Skills
      Projects
      Experience
      Exploration
      Contact
```

This is a suggested logical structure, not a requirement to reorganize the entire repository.

Adapt it to the existing architecture.

## 7.4 Animation Component Requirements

Reusable animation components should support:

- Configurable duration.
- Configurable delay.
- Configurable easing.
- Optional stagger.
- Responsive behavior.
- Reduced-motion fallback.
- Appropriate trigger configuration.

Avoid creating a generic animation abstraction so complicated that it becomes harder to use than writing the animation directly.

## 7.5 Cleanup and Lifecycle

Every scroll-triggered animation must be properly cleaned up.

Requirements:

- Kill or revert GSAP timelines when appropriate.
- Remove event listeners.
- Avoid duplicated ScrollTrigger instances.
- Prevent animation initialization from running repeatedly.
- Handle component mount and unmount correctly.
- Recalculate responsive animations when layout changes.

Do not leave inactive triggers or listeners after navigation.

## 7.6 Layout Stability

Animations must not introduce layout shifts.

Prefer animating visual layers rather than changing the document's actual layout dimensions.

Reserve image dimensions.

Do not hide important content indefinitely while waiting for JavaScript animation initialization.

If JavaScript fails, the page must remain readable.

---

# 8. ACCESSIBILITY AND REDUCED MOTION

Accessibility is mandatory.

## 8.1 Reduced Motion

Implement:

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable or simplify non-essential motion */
}
```

When reduced motion is enabled:

- Disable parallax.
- Disable unnecessary continuous ambient animation.
- Replace large movement with simple opacity transitions or immediate presentation.
- Remove unnecessary scale and rotation.
- Avoid long sequential entrance delays.
- Ensure content is immediately visible.

Do not simply stop animations while leaving elements hidden.

## 8.2 Keyboard Accessibility

All interactive elements must remain keyboard accessible.

Requirements:

- Visible focus states.
- No hover-only information.
- No animation-dependent navigation.
- No keyboard traps.
- No focus loss caused by visual transitions.

## 8.3 Content Accessibility

Motion must never be the only way to communicate information.

Text must remain available to assistive technologies.

Avoid splitting meaningful content into inaccessible visual-only character sequences.

---

# 9. PERFORMANCE REQUIREMENTS

The website is an interactive portfolio, not a graphics benchmark.

Performance is part of the design quality.

## 9.1 Core Requirements

Target the following Core Web Vitals:

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200ms |
| CLS | ≤ 0.1 |

These are performance targets, not guaranteed results.

They must be measured on the implemented website.

## 9.2 Animation Performance

Requirements:

- Prefer transform and opacity.
- Avoid excessive blur.
- Avoid large numbers of simultaneous animations.
- Avoid unnecessary infinite animations.
- Use `will-change` only when justified.
- Avoid expensive per-frame React state updates.
- Avoid continuous DOM measurements during scrolling.
- Use optimized image assets.
- Lazy-load non-critical media.

## 9.3 Mobile Performance

Test on a lower-powered mobile device or an appropriate performance simulation.

Verify:

- Smooth scrolling.
- No major frame drops.
- No delayed interaction feedback.
- No excessive CPU or GPU usage.
- No visual glitches during viewport changes.

If an effect creates significant performance problems, simplify it.

Do not sacrifice usability to preserve a decorative animation.

---

# 10. ANIMATION QA CHECKLIST

The implementation is not complete simply because animations exist.

Test the actual behavior.

## 10.1 Visual QA

- [ ] Hero headline reveals correctly.
- [ ] Hero supporting content follows the intended sequence.
- [ ] Hero focal point has independent motion.
- [ ] About section uses editorial text revelation.
- [ ] Skills categories enter sequentially.
- [ ] Skills interactions respond correctly.
- [ ] Project images use deliberate reveal transitions.
- [ ] Project metadata and titles have proper sequencing.
- [ ] Project hover interactions work.
- [ ] Timeline progression is visible.
- [ ] Exploration section has restrained atmospheric motion.
- [ ] Contact section has a quiet closing transition.
- [ ] Navigation transitions correctly between scroll states.
- [ ] Section transitions feel visually connected.
- [ ] No section uses generic fade-up as its only animation.

## 10.2 Functional QA

- [ ] All links work.
- [ ] All buttons work.
- [ ] Navigation remains usable during animations.
- [ ] No animation blocks interaction.
- [ ] No element remains invisible after scrolling.
- [ ] No duplicated animation triggers.
- [ ] No console errors.
- [ ] No broken responsive behavior.
- [ ] No layout shifts caused by animation.
- [ ] Browser back and forward navigation work correctly.

## 10.3 Responsive QA

Test at minimum:

- [ ] Desktop viewport.
- [ ] Tablet viewport.
- [ ] Mobile viewport.
- [ ] Narrow mobile viewport.

Verify that animation behavior is adapted to the actual layout.

## 10.4 Accessibility QA

- [ ] Reduced-motion mode works.
- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Content is accessible without animation.
- [ ] No hover-only information.
- [ ] No excessive flashing or distracting movement.

---

# 11. IMPLEMENTATION WORKFLOW

Do not attempt to implement every animation at once without validation.

Follow these phases.

## Phase 1: Animation Audit

Inspect the current implementation.

Identify:

- Existing animation libraries.
- Existing animation components.
- Existing scroll triggers.
- Existing entrance transitions.
- Existing hover interactions.
- Missing animations.
- Conflicting animations.
- Performance issues.

Produce:

`docs/ANIMATION_AUDIT.md`

The audit must contain:

1. Existing implementation.
2. Missing requirements.
3. Incorrect implementations.
4. Technical conflicts.
5. Recommended corrections.

Do not modify the website during this phase.

## Phase 2: Global Motion Foundation

Implement:

- Timing tokens.
- Easing tokens.
- Shared animation utilities.
- Reduced-motion handling.
- Scroll-trigger infrastructure.
- Lifecycle cleanup.

Validate the foundation before proceeding.

## Phase 3: Hero and Navigation

Implement and validate:

- Hero entrance choreography.
- Headline reveal.
- Supporting information sequence.
- CTA transitions.
- Visual focal point.
- Hero scroll behavior.
- Navigation scroll states.
- Active section indicator.

These components establish the website's motion language.

## Phase 4: Main Section Animations

Implement in this order:

1. About.
2. Skills.
3. Projects.
4. Experience.
5. Exploration.
6. Contact.

Do not reuse the same entrance behavior indiscriminately.

## Phase 5: Responsive Adaptation

Review every major animation at tablet and mobile sizes.

Simplify where necessary.

## Phase 6: Quality Assurance

Perform the full QA checklist.

Fix incomplete, inconsistent, or broken animations.

Do not declare completion until the required behaviors have been tested.

---

# 12. DEFINITION OF DONE

The animation implementation is complete only when all of the following are satisfied.

## Motion Quality

- Each major section has a recognizable motion identity.
- Hero choreography is complete.
- Project showcase receives appropriate visual emphasis.
- Scroll transitions feel continuous.
- Interactive feedback is consistent.
- Animation timing feels intentional.
- No excessive or meaningless movement exists.

## Technical Quality

- Animation logic is maintainable.
- No duplicated triggers.
- No competing transforms.
- No unnecessary dependencies.
- No significant performance regression.
- Lifecycle cleanup works.
- Responsive behavior is implemented.

## Accessibility

- Reduced-motion behavior works.
- Content remains accessible without animation.
- Keyboard interaction remains functional.
- No essential information depends on hover.

## Visual Consistency

The final experience must feel like one coherent website.

It must not look like several unrelated animation demos combined into one page.

**Important:** A website where every element simply fades upward when scrolling does not satisfy this specification.

A website with many animations but no coherent choreography also does not satisfy this specification.

The objective is not to maximize the number of animations.

The objective is to create a deliberate visual narrative through motion.

---

# 13. FINAL INSTRUCTIONS TO THE IMPLEMENTATION AGENT

Before finishing:

1. Compare the implementation against every section in this document.
2. Verify every required animation.
3. Verify desktop and mobile behavior.
4. Verify reduced-motion behavior.
5. Verify performance.
6. Fix all incomplete implementations.
7. Update `docs/ANIMATION_AUDIT.md` with the final status.
8. Report any requirement that could not be implemented and explain why.

Do not claim that an animation is complete merely because its component exists.

It must be visible, functional, responsive, and consistent with the intended design.

The final result should feel like an immersive editorial experience with cinematic pacing, deliberate movement, and meaningful visual storytelling.

**Motion is part of the interface, not decoration added to it.**