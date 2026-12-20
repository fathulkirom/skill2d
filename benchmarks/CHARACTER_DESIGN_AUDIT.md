# A05 Character Design and Animation Quality Audit

## Direction

SKILL2D is a universal 2D animation production system. Character construction must follow the story, design brief, visual direction and animation method. It supports hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout, frame-by-frame, rigged, cinematic and hybrid work. No one method is the default. Stickman is a possible style choice only when the brief calls for it.

## Research applied

- Disney Animation describes visual development as exploration of story-driven character/world look through appeal, color, design and composition, with versatility across techniques: [Visual Development](https://www.disneyanimation.com/process/visual-development/).
- Disney's hand-drawn workflow plans strong poses and facial expressions from thought and feeling, then uses timing, weight, mass and overlap while cleanup preserves the animator's intention and on-model identity: [Hand-Drawn Animation](https://www.disneyanimation.com/process/hand-drawn-animation/).
- Toon Boom's production guidance recommends turnarounds, action poses and expression sheets, plus lip-sync and hands/feet sheets when the cutout rig and character demand them: [Finalizing character sheets](https://helpcentre.toonboom.com/hc/en-ca/articles/57134612631955-Character-Design-03-Finalizing-the-character-sheets).
- Disney's *Tangled* hair workflow describes a hybrid of keyframed art direction and simulation: physical motion alone did not meet silhouette and interaction requirements. This supports choosing tools according to shot needs rather than making simulation the design authority: [Directing Hair Motion on Tangled](https://media.disneyanimation.com/uploads/production/publication_asset/8/asset/artDirectHair11.pdf).
- Disney's *Paperman* paper describes combining spatially stable motion fields with an artist-controlled 2D drawing workflow, illustrating a hybrid where technical interpolation supports rather than replaces drawing decisions: [Computer-Assisted Animation of Line and Paint](https://media.disneyanimation.com/uploads/production/publication_asset/122/asset/pman.pdf).

These sources inform production principles. They do not prescribe a universal anatomy ratio, style or rig topology.

## Static design gate before animation

For each character, record the narrative function, age/species/body plan, cultural and material context, movement range, acting range, rendering method and delivery constraints. Explore distinct silhouette/proportion/contour/costume/color hypotheses when the brief leaves room. Do not count a recolor or a minor hair change as a distinct design.

Review each viable design in:

1. Solid silhouette and negative-space view at thumbnail and shot scale.
2. Front, three-quarter and profile, with back view when continuity or rigging needs it.
3. Neutral, key emotional extremes, speech shapes where needed, and at least one narrative pose.
4. Grayscale/value grouping, palette, and representative light.
5. Rig/deformation test or redraw test according to the actual production method.
6. Costume, hair, hands, feet and prop-contact views required by the brief.

Pass requires role readability, appealing and intentional contour rhythm, consistent identity, expressive range, material/story logic, projection credibility, and a practical route to required motion. Record a failure by symptom and root cause; do not animate a design that fails the applicable static gate.

## Tool choice

Remotion remains the frame-addressable composition/render host. SVG paths and React components are appropriate for this study's authored vector alternatives; they are not a universal production answer. Use frame-by-frame authored drawings for poses where path interpolation harms contour or acting. Use grouped cutout layers for stable pivots and overlap. Use mesh deformation only when tested and justified. Keep camera projection, local landmarks and contact anchors deterministic. Tool behavior must follow the approved design and shot.

## Actual alternatives benchmark

Brief: Naya is a quiet, observant night-shift bookbinder who arrives in rain and later offers/receives a warm cup. The same narrative role was interpreted as four authored visual directions: traditional drawn, stylized cartoon, anime/graphic and cinematic 2D. No generated artwork or external images are used. Each card tests a front/three-quarter/profile identity lineup, pose/action change and expression variation.

Source: `a05-production/src/CharacterStudy.tsx`.

| Render | Result | Decision |
|---|---|---|
| D01 v1 (`out/D01-character-design-audit.mp4`) | FAIL static design. Although four labels and color treatments differ, silhouettes/proportions remain too similar and faces are too small to evaluate convincingly. This is a real iteration failure. | Do not select an art direction from v1. |
| D01 v2 (`out/D01-character-design-audit-v2.mp4`) | FAIL static design. Direct inspection shows anime hair reads more distinctly and proportions vary, but the shared face, coat/pouch, simplified limb/hand construction and near-identical base pose still make the alternatives look like variants of one template. | Do not select a production direction. |
| D01 v3 (`out/D01-character-design-audit-v3.mp4`) | PARTIAL redesign / FAIL acceptance. Cinematic Naya is now a separate authored design with bookbinder apron, working pockets/tools, asym bob/pencil, longer raincoat and altered proportions. Other styles remain recognizable as different language tests. Identity and role cues improved. Hands, anatomy, profile construction, expression range, line finish and silhouette/action variety remain below a professional model-pack gate. | Keep Naya as an unapproved candidate for further static refinement. Do not promote to T01–T10 production yet. |

## Current professional status

- Static design quality: **FAIL** for v1/v2; **PARTIAL, still below acceptance** for v3. The D01 v3 sheet was inspected in an uploaded video window and in the local four-frame contact sheet.
- Animation quality: **NOT_RUN** for this design study; its staged pose/display changes do not establish natural performance.
- Cross-style transfer: **NOT_RUN** as an isolated model inference. Code-authored alternatives only establish that one render can show multiple art directions.
- Production T01–T10: previous contact-sheet review remains **FAIL artistic**. These changes do not retroactively pass those videos.
- Audio perceptual review: **NOT_RUN** in the available runtime.

## Rubric and v3 visual findings

Visual rubric per style: 0 = missing/broken, 1 = weak, 2 = functional, 3 = compelling. Critical categories are silhouette/shape language, identity and story fit, anatomy/projection, face/acting range, and style-specific production readiness. A style cannot pass with any critical category below 2; this threshold was set before scoring D01 v3.

| Candidate | Silhouette / shape | Story identity | Anatomy / views | Face / acting | Style production fit | Decision |
|---|---:|---:|---:|---:|---:|---|
| Traditional drawn | 1 | 1 | 1 | 1 | 1 | FAIL; generic line-and-fill construction, no convincing pose redraw language |
| Stylized cartoon | 2 | 1 | 1 | 1 | 1 | FAIL; broader mass, but same costume/feature template and weak hands |
| Anime/graphic | 2 | 1 | 1 | 2 | 1 | FAIL; hair and head read more clearly, acting and anatomy remain shallow |
| Cinematic Naya v3 | 2 | 2 | 1 | 1 | 2 | FAIL; occupational design cues improved, profile, facial planes and articulated contact are incomplete |

The scores are a documented single-agent visual inspection, not an independent professional review. They do not establish artist-quality acceptance. All four should remain candidates for further redesign or be replaced if the brief changes.

D01 v3 is H.264 1920×1080 at 24 fps, 11.0 seconds, no audio. Its large render and contact sheet remain local/ignored. Local SHA-256:

- D01 v1: `47f0ebbe17361a22e49a2a2a3eb01e93392f58ae265393e9e37974f646e1fdcd`
- D01 v2: `9403555001c05b70bdad2f162028eac9394a5109d24e58ba2997a7e06fddda2a`
- D01 v3: `bb434af169603e04a60f9a125fa67c3926b8ecfe06f0bb6096748aa19490b26e`
- D01 v3 contact sheet: `37adf4c5dab5b4860fa18b16fb1ee5eb9bf16e9c511f839f07e6620553cf0b90`

No professional signoff or model capability improvement is claimed.
