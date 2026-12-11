# Reparo design system

Premium minimalism with an editorial voice. Keep appliance care practical and calm, with a clear camera-to-guide path.

## Visual system

Deep navy #142C3A, cool mist #F1F7F8, teal #087461 and mint #78E4C7. Light mode pairs white cards with a mist canvas and teal actions. Dark mode uses a #0C1821 canvas, blue-slate cards and mint actions. Camera and safety panels use a consistent navy inverse surface. Warning colours remain coral/red and never rely on colour alone. All application surfaces use semantic CSS tokens. DM Sans Variable provides controls/body copy; Libre Caslon Display provides editorial headings. Fonts remain self-hosted.

Use a consistent 4/8 px spacing rhythm, a 1280 px content measure, fine borders, 8–16 px radii and restrained shadows. Primary body copy and form inputs use 16 px; supporting copy uses 13–15 px, and metadata is at least 12 px. Interactive targets are at least 44 px. Avoid ornamental blur and fake product statistics.

## Information architecture

/ introduces the product and offers Scan an appliance and manual entry. /scan is the focused camera/photo studio. /app is the care dashboard, with shareable query-based views for appliances, cases, manuals, tools and data. All existing safety and privacy requirements remain visible.

## Motion

MotionConfig respects reduced motion. Use brief entrance/reveal transitions, spring feedback on appliance cards, a shared active indicator in workspace navigation, and native-dialog enter/exit transitions. No decorative infinite animation, parallax, paid Motion+ dependencies or autoplay camera access. Reduced-motion users see content immediately without spatial movement.

## Quality checks

Verify 390 px mobile and desktop layouts, light/dark contrast, tab/arrow/Escape keyboard behavior, focus restoration, failed requests, hazard stops and the camera consent boundary. Existing API and storage tests remain authoritative for functionality.
