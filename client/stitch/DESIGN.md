---
name: Raw Protocol
colors:
  surface: '#fdf8f8'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#444748'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#356380'
  on-secondary: '#ffffff'
  secondary-container: '#afddfe'
  on-secondary-container: '#34627e'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#0b1f18'
  on-tertiary-container: '#73897f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#c7e7ff'
  secondary-fixed-dim: '#9fcced'
  on-secondary-fixed: '#001e2e'
  on-secondary-fixed-variant: '#194b67'
  tertiary-fixed: '#d1e8dd'
  tertiary-fixed-dim: '#b5ccc1'
  on-tertiary-fixed: '#0b1f18'
  on-tertiary-fixed-variant: '#374b43'
  background: '#fdf8f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  h1:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.5'
    letterSpacing: '0'
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  mono-code:
    fontFamily: monospace
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 2px
---

## Brand & Style

This design system is built on the principles of **Neo-Brutalism**, prioritized for a high-efficiency chat environment. The aesthetic is intentionally raw and unrefined, stripping away decorative shadows and gradients in favor of structural integrity. 

The brand personality is utilitarian, precise, and transparent, mimicking the functional beauty of a modern IDE or developer console. It targets power users who value information density and clarity over visual fluff. The emotional response is one of confidence and speed—the interface does not hide its mechanics, but rather uses them as the primary visual language.

## Colors

The palette is rooted in high-contrast neutrality. The primary background uses an off-white to reduce eye strain compared to pure white, while the "Soft Black" provides a heavy, grounding force for text and structural borders.

- **Primary (Soft Black):** Used for all structural lines, primary text, and high-emphasis button states.
- **Secondary (Muted Blue):** Used for technical actions, links, and system-level notifications (e.g., file transfers, code snippets).
- **Tertiary (Sage Green):** Reserved for user presence indicators, "Sent" confirmations, and success states to provide a calm counterpoint to the rigid black lines.
- **Surface:** A pure white is used sparingly for the active chat input and message bubbles to create a subtle layered effect against the off-white background.

## Typography

This design system utilizes **Space Grotesk** across all UI tiers to maintain a technical, geometric appearance. The typeface’s idiosyncratic letterforms reinforce the "developer tool" aesthetic.

- **Headlines:** Set with tight tracking and heavy weights. 
- **Body Text:** Standardized at 16px for readability with generous line height to balance the heavy borders of the containers.
- **Labels:** Small caps are used for metadata (timestamps, channel names) to distinguish them from message content without needing to change the font family.
- **Code:** While the primary font is Space Grotesk, actual code blocks within the chat should fallback to a standard system monospace font.

## Layout & Spacing

The layout is a **rigid, raw grid**. All elements must align to a 4px baseline. Every major UI container (Sidebar, Chat Feed, Thread Panel) is separated by a visible 2px-3px border, effectively replacing the concept of gutters with physical dividers.

- **Grid:** A 12-column system is used for the desktop view, but layouts are mostly determined by vertical "panes" that snap to the viewport edges.
- **Padding:** Internal container padding should be a consistent 16px (md) to ensure text does not touch the heavy borders.
- **Margins:** Zero-margin philosophy; components should "butt" against each other, separated only by their shared 2px borders to create a monolithic, gap-less appearance.

## Elevation & Depth

This system intentionally avoids depth. There are no Z-axis shadows or blurs. 

- **Flat Stack:** Visual hierarchy is achieved strictly through color fills and line weight. 
- **Active State:** When a component is "elevated" (e.g., a hovered button or a focused input), it does not lift off the page. Instead, it should swap its background and foreground colors (Inversion) or increase its border thickness from 2px to 4px.
- **Overlays:** Modals or context menus should have a solid 3px border and a 100% opaque background to "cut" through the layers below, rather than floating over them.

## Shapes

The shape language is strictly **rectangular**. 

- **Corners:** 0px border-radius across all elements, including buttons, message bubbles, and input fields.
- **Borders:** A universal 2px border width is the default. Interactive elements or primary containers use a 3px border to signify importance.
- **Lines:** All lines must be solid; no dashed or dotted borders are permitted, as they undermine the "brutalist" structural integrity.

## Components

### Buttons
- **Primary:** Solid Black background, White text. No border needed (or Black 2px border). On hover: Invert colors (White background, Black text).
- **Secondary:** Transparent background, 2px Black border. On hover: Sage Green background.
- **Ghost:** No background or border. Underlined text only.

### Message Bubbles
- Unlike traditional chat apps, bubbles are not pill-shaped. They are rectangular blocks with 2px borders. 
- **Incoming:** Off-white background, 2px Black border.
- **Outgoing:** Pure White background, 2px Black border.
- **Metadata:** Timestamps and "Read" receipts are placed outside the bubbles in the `label-caps` style.

### Input Fields
- Chat input is a full-width rectangular block at the bottom of the screen.
- 3px top border to separate it from the feed.
- Text is indented by 16px.
- Focused state: The 3px border changes to Muted Blue.

### Chips & Tags
- Used for channel names or user roles.
- 1px border with a 0px radius.
- Background uses Muted Blue or Sage Green at 20% opacity to highlight without distracting.

### Lists (Sidebar)
- Each item is separated by a 1px horizontal border.
- Active state: The entire background of the list item becomes Muted Blue with Black text.
- Notification badge: A solid Black square with White text (Space Grotesk Bold).

### Code Blocks
- Nested containers within messages.
- Different background color (#EAEAEA) and a 1px inset border to give a "sunk" appearance without using shadows.