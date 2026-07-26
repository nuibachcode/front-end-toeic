---
name: Cognitive Prep
colors:
  surface: '#f7f9ff'
  surface-dim: '#d7dae0'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4fa'
  surface-container: '#ebeef4'
  surface-container-high: '#e5e8ee'
  surface-container-highest: '#dfe3e8'
  on-surface: '#181c20'
  on-surface-variant: '#414754'
  inverse-surface: '#2d3135'
  inverse-on-surface: '#eef1f7'
  outline: '#727785'
  outline-variant: '#c1c6d6'
  surface-tint: '#005bc0'
  primary: '#005bbf'
  on-primary: '#ffffff'
  primary-container: '#1a73e8'
  on-primary-container: '#ffffff'
  inverse-primary: '#adc7ff'
  secondary: '#006e2c'
  on-secondary: '#ffffff'
  secondary-container: '#86f898'
  on-secondary-container: '#00722f'
  tertiary: '#8f4d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#b36200'
  on-tertiary-container: '#ffffff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc7ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004493'
  secondary-fixed: '#89fa9b'
  secondary-fixed-dim: '#6ddd81'
  on-secondary-fixed: '#002108'
  on-secondary-fixed-variant: '#005320'
  tertiary-fixed: '#ffdcc2'
  tertiary-fixed-dim: '#ffb77b'
  on-tertiary-fixed: '#2e1500'
  on-tertiary-fixed-variant: '#6d3a00'
  background: '#f7f9ff'
  on-background: '#181c20'
  surface-variant: '#dfe3e8'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max-width: 1280px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
---

## Brand & Style

The design system is engineered for a high-stakes educational environment, specifically AI-powered TOEIC preparation. The brand personality is **authoritative yet encouraging**, aiming to reduce test anxiety through clarity and precision. 

The style is **Corporate / Modern**, leaning into a highly structured, "Interface-as-a-Tool" philosophy. It prioritizes cognitive load reduction by using ample white space and a systematic hierarchy. The visual language avoids decorative flourishes in favor of functional clarity, ensuring the user remains focused on linguistic nuances and exam data.

## Colors

The palette is anchored by **Primary Blue (#1A73E8)**, signifying stability and institutional trust. This color is reserved for primary actions, progress indicators, and active navigation states. 

- **Success & Growth:** Use Green (#34A853) strictly for positive performance metrics, correct answers, and completed milestones.
- **Attention & Improvement:** Use Orange (#FB8C00) to highlight weak points in AI diagnostics or pending tasks.
- **Foundations:** Backgrounds remain a crisp White to maximize text contrast. Soft Greys (#DADCE0) are utilized for structural containment without creating visual noise.

## Typography

This design system utilizes **Inter** exclusively to ensure maximum legibility across dense reading passages and complex data dashboards. 

- **Exam Content:** Use `body-lg` for reading comprehension passages to minimize eye strain.
- **Hierarchy:** Use `label-sm` in all-caps for category tags (e.g., "PART 5", "LISTENING").
- **Contrast:** Maintain a high contrast ratio between text and background, specifically using `neutral_color_hex` for secondary information and pure black or deep navy for primary text.

## Layout & Spacing

The layout follows a **12-column fluid grid** for desktop and a **4-column grid** for mobile. A strict 8px spacing scale governs all padding and margins to create a rhythmic, predictable interface.

- **Dashboard:** Uses a "Card-Wall" approach where widgets are grouped by functional relevance.
- **Exam Mode:** Employs a centered, single-column focus mode (max-width 800px) to simulate the testing environment and prevent peripheral distraction.
- **Vertical Rhythm:** Paragraphs in educational content should utilize a 16px bottom margin to maintain clear separation between questions and answer choices.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Low-contrast outlines**. 

- **Level 0 (Background):** Pure White (#FFFFFF).
- **Level 1 (Cards/Sidebar):** Use a subtle light-grey background (#F8F9FA) or a 1px border (#DADCE0) with no shadow to define boundaries.
- **Level 2 (Interactive Elements):** Hover states on cards should trigger a soft, ambient shadow (0px 4px 12px rgba(0,0,0,0.05)) to indicate interactivity without feeling "heavy."
- **Overlays:** Modals and AI-assistant panels use a stronger elevation with a 20% backdrop blur to maintain context while focusing the user's attention.

## Shapes

The shape language is **Soft (0.25rem / 4px)**. This choice strikes a balance between the precision of a professional testing tool and the approachability of a modern learning app. 

- **Standard Buttons:** 4px radius.
- **Data Cards:** 8px radius (`rounded-lg`) to differentiate structural sections from smaller UI components.
- **Inputs:** 4px radius to maintain a systematic, "form-heavy" professional aesthetic.

## Components

- **Buttons:** Primary buttons use a solid Blue fill with white text. Secondary buttons use a 1px Grey border with Blue text. 
- **Exam Cards:** Use a White background, 1px border (#DADCE0), and 8px padding. On active selection, the border shifts to Primary Blue.
- **Performance Chips:** Small, rounded-pill indicators with low-opacity backgrounds (e.g., 10% Green for "Proficient") and high-contrast text.
- **Inputs:** Text fields use a 1px border that thickens to 2px Primary Blue on focus. Labels should always be visible above the field using `label-md`.
- **Progress Bars:** Use a thick 8px track. The unfilled portion is Soft Grey, while the filled portion uses Primary Blue or Green depending on the context (Completion vs. Accuracy).
- **AI Feedback Tooltips:** Styled with a slight Primary Blue tint in the background to signify "AI-generated" insights, distinct from standard system messages.