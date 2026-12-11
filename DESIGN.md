# Celeris Robotics — monochrome design system

Based on the user-provided [Vercel design reference](DESIGN-vercel.md). The explicit request for a black-and-white site takes precedence over that reference's optional color accents and hero mesh gradient.

## Palette and surfaces

Use near-white `#fafafa` as the page canvas, white `#ffffff` cards, and near-black `#171717` for headings, primary actions, selected states and benchmark data. Body copy uses `#4d4d4d`, supporting copy `#666666`, and metadata `#737373`. Structural borders use `#ebebeb`; interactive borders may step up to `#d4d4d4` or black. Keep illustrations, focus indicators, favicon and code monochrome. Author neutral SVG fills and strokes directly; do not desaturate the entire site with a filter.

## Typography

Use the installed Helvetica Neue / Helvetica family, with Arial and sans-serif fallbacks. Helvetica sets prose, headings, controls and the single-line CELERIS ROBOTICS wordmark. Headings use weight 600 with tight tracking, buttons and labels 500, body 400. Hero type is 64px on desktop and 52px on mobile; section headings are 42px on desktop and 38px on mobile. Browser presentation headlines retain a larger scale to suit the stage. Use Helvetica for technical eyebrows and system monospace for code. Body is 18–20px / 1.55–1.65; supporting text 15–16px; captions 13–14px. Keep functional labels readable on mobile.

## Layout and components

Center the landing page in a 1200px container with comfortable responsive gutters. Use a 4px spacing scale and 96–128px between major sections, reducing to 64–80px on smaller screens. Cards are white, bounded by one-pixel hairlines, with 12px radii and minimal elevation. Marketing CTAs are black pills with white labels; nav and app controls use 6px radii. All touch targets are at least 44px. On mobile, primary marketing CTAs span the available width. Dialogs and menus may use a subtle layered neutral shadow. Forms, navigation, application selectors and FAQ states must be equally clear without color.

## Robot visuals and motion

The landing hero uses a real-time 3D industrial cell in silver, graphite and black: two original factory manipulators, machined rotary joints, cast housings, service cables, a parallel gripper, roller conveyor and fixture table. Use physically based materials, soft shadows and locally generated reflections, not branded robot models or remote imagery. The component being moved is dark, not green. Pedestals stay fixed; the links, wrist and gripper articulate through a pick-and-place cycle. Keep workpiece orientation continuous at handoffs and use a brief inventory crossfade for loop reset. Label the sequence as illustrative, not footage of the 4.3× benchmark. Keep pointer/keyboard view controls, pause, offscreen and background-tab suspension, print suspension, static reduced-motion mode and a rendered-image fallback. The pitch retains its original articulated SVG. Use only a faint neutral pixel/grid field around the hero. Scroll entrances and task transitions remain restrained. Schematics remain uncropped.

## Pitch and content

Apply the same light monochrome system across all eleven slides, menus, notes, controls and print layouts. Desktop slides fit the presentation stage; mobile slides may scroll vertically. Preserve keyboard navigation, slide overview, notes, fullscreen and one landscape page per printed slide.

Keep the 4.3× motion-time advantage versus the VLA baseline prominent, with the founder-reported one-simulated-task qualification. All policy generation, processing, review and execution remain described as on premises. Do not invent customers, funding, endorsements, compatibility or telemetry. Keep Apple's attribution and the distinction between published AMP research and Celeris positioning.
