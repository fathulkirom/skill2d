# Production case: SC01 shared-space and gate-scope failure

Status: **Spatial/contact technical correction PASS within named assertions; artistic scene acceptance FAIL; full-scene audiovisual review NOT_RUN**  
Observed: 2026-12-21  
Scope: EP003 SC01 visual development. This is a transferable failure case, not an approved asset, style, template, or universal renderer.

## What failed

The first room study placed back wall, floor, window, side-wall counter, table, chair, body and hand with independent SVG screen-space paths. Source inspection found no canonical room dimensions, world anchors, camera basis, common projection, or shared contact data. Local transforms (including manual cup scaling) adjusted appearance after placement. Result: converging directions, scale, body axes and contacts could disagree even though each path rendered correctly.

The artifact review also over-scoped a contour observation. Improving the neck/collar and hand contour was reported as “pose PASS” without proving the pelvis/seat support, shoulder/torso orientation, reach, hand/table contact or the full composition. The status is revoked. This was an evidence-scope error in the review method; it is not rescued by other checklist entries.

## Causal chain and corrections

| Layer | Verified cause | Correction |
|---|---|---|
| Visual defect | Interior surfaces, furniture and actor did not read as one room; contact and light felt composited. A follow-up phone insert also made the phone too small and the hand read as a detached shape. | Make a shot-level room/camera/contact record before authored contours; choose shot scale from the narrated object and omit unmotivated contact. |
| Production decision | Art exploration jumped directly to polished object paths, with no blockout proving camera and support relationships. | Render a neutral construction view first; treat it as geometry evidence only. |
| Implementation | Independent screen points and local scaling bypassed shared projection. The first window-light patch was projected without clipping to its tabletop; its corners landed outside frame at approximately x −9,602…9,924 px / y −2,225…11,385 px. | Store physical dimensions/anchors in room coordinates, derive screen points from one camera, intersect light rays with receiving surfaces and clip to the surface bounds. |
| Asset capability | No room, furniture or character master was available in Asset2D; no compatible master could be assumed. | Keep SC01 instances as project candidates. Do not register them in Asset2D until artistic, functional, integration and reuse evidence passes. |
| Skill competency/discovery | Relevant knowledge existed in S06/S11/S12/S13/S19/S29/S32/S42/S46/S48, but the source did not consume a shared scene record and no test asserted that it did. | Link specialists through canonical shot state and a falsifiable integration proof. Knowledge text alone is not a competence pass. |
| Research | Earlier hand-focused research did not establish an interior/perspective/art-direction benchmark. | Inspect actual studio visual-development/layout examples and an interior perspective construction reference; extract shared-world/shot-sequence principles without tracing or copying. |
| Tool | Remotion rendered authored paths; no evidence showed a rendering defect. | Continue Remotion + FFmpeg. Change the construction method first; adopt another tool only after a measurable gap. |
| Quality gate | A narrow contour change was promoted to an integrated pose PASS. No shared-camera room proof, surface-bound light test, actual render review, or multi-view check existed. | Scope findings to the exact claim and artifact. A silhouette or landmark observation cannot pass pose, contact, compositing, animation or scene integration. |

## Research checked and applied

On 2026-12-21, inspect the actual images linked from [Disney Animation Visual Development](https://www.disneyanimation.com/process/visual-development/): a *Casita* interior construction study, Mirabel multi-pose/prop study, and *Moana 2* color/story panels. Transferable observations: repeated landmarks hold a world together; pose variants expose identity and object-contact changes; successive panels change composition and color in service of beats. [Disney Animation Layout & Final Layout](https://www.disneyanimation.com/process/layout/) describes shot-level integration of characters, sets, props, cameras, staging, editing and continuity. The [Interior Construction Drawings reference](https://homes.ieu.edu.tr/iaed204/Construction%20Drawings%20and%20Details%20for%20Interiors.pdf) explains a common horizon/vanishing-point construction for the room and furniture. These are professional/practical references, not universal laws; no visual was traced or used as production media.

For shot-level light and composite intent, inspect Disney Animation's [Lighting process](https://www.disneyanimation.com/process/lighting/) alongside its layout reference. Its public guidance links color, contrast and lighting design with story mood and final shot compositing; this supports treating a light cue as a coordinated source/receiver/composite decision rather than a decorative overlay. For material response, inspect the SIGGRAPH course [Physically-Based Reflectance for Games](https://www.jankautz.com/courses/GameCourse/) as background on reflectance phenomena and practical trade-offs. These 3D principles are not imported as a renderer requirement; the SC01 implementation remains editable 2D. For seated scale and reach, inspect NASA OCHMO-HB-004, Revision A, [Anthropometry, Biomechanics, and Strength](https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-hb-004-rev-a-dec2023.pdf), especially its seated height, seat-pan height, sitting wrist height, hip breadth and seated reach examples. The handbook contextualizes dimensions by population, posture, task, clothing, mobility and environment. Its aerospace datasets are not an Indonesian civilian character template; use them only as bounded reference checks and document the designed individual's assumptions. No percentile or ratio is treated as universal.

## Tested scene-local method

W-E source: `core/ep003/development/sc01/spatial-foundation.mjs` and `spatial-construction.jsx`.

1. Declare metre units, handed axes, room bounds, floor datum, camera eye/target/up, focal length, principal point and near-plane guard.
2. Construct camera-right/up/forward basis and project world anchors to editable SVG. No 3D mesh or generalized renderer is used.
3. Store room surfaces, window plane, table extents, chair support and pose/contact landmarks in the same record.
4. Render both the primary and reverse-view construction preview using that record. The intended visual use remains unapproved.
5. Intersect the proposed window-light rays with the tabletop and clip the footprint to the table bounds before projecting it; test that the phone center receives that footprint.
6. Put the phone underside on the tabletop support plane, derive the case and glass heights above it, and keep contact and cast-shadow passes separate.
7. Build the object insert from the same camera/phone/table record and assess its crop and hierarchy in a rendered frame sequence.

Measured evidence: eight Node tests passed for room/camera mapping, phone/table footprint and underside clearance, light-plane clipping and camera depth, parallel-line convergence, declared character support/contact, near-plane rejection, camera-dependent re-projection and alternate-view projection. Remotion rendered two 1920×1080 construction stills and successive phone-insert stills. Source audit found `table.topY=0.75m` but the phone underside at `0.768m`, leaving an 18mm unsupported gap; the soft ellipse had visually disguised it. The phone base is now at `0.751m` and the rounded case/glass rise from that contact plane. The added numeric test rejects a phone whose underside misses the table by more than 1mm. Current r10 still SHA-256 `8a70f4964b67086c3d07a889a02a2057008bf2230ec8158b6a31a74567e0ea0f` is outside Git. The geometry/contact defect is corrected in source, but the rendered phone and wood remain stylized and under-detailed, the light/reflection response still reads as simplified shapes, and the shot has not been integrated with its room or neighboring beats. This is **artistic FAIL**, not a production master. A 43-frame, 1920×1080/30fps camera-push study (SHA-256 `90c910b523e7e212aa47ec851589bc5dcfec5f5b66c9f221e71ab5bda70ba0cb`) and an all-frame 30fps contact sheet (SHA-256 `bc16f1716f42fe4e272f2e39f980baac45681431ceea8d21799078b686cf4478`) were reviewed. The camera push was also played at normal speed in QuickTime; it appeared gradual without a visible snap. The clip has no audio; no audio review is claimed. R1 remains rejected because the phone was too small, the forearm/hand read as one loose patch, and the image carried an unmotivated cup; R6 improved object hierarchy and removed the unneeded hand/cup but still lacked material depth. No Asset2D master is approved. **Only the eight named spatial/contact assertions and the scoped still/short-clip review have evidence.** Character anatomy, seat/body integration, running water, lamp, full SC01 editing, sound and full-scene audiovisual playback remain NOT_RUN.

### Additional root cause: phone support was not part of the model

The phone looked as if it rested on the tabletop, but its source `bottomY` was 18mm above the table plane. The shadow artwork was then used as if it could supply grounding. That mismatch was not caught because the earlier test checked “above the table” and footprint bounds, not underside-to-support distance. The failure therefore crossed prop design, spatial integration, shadow work, test specification and audit scope. The correction represents the underside, case and glass as separate heights above one support plane and tests the underside clearance. This is a local verified geometry repair; it does **not** establish realistic contact shading or high-quality material response. The generalizable lesson is to test physical support before judging a shadow, and never let contact shading stand in for contact geometry. A different support surface and a different prop have not yet been tested, so generalization remains **NOT_RUN**.

## Regression and generalization conditions

For any new integrated shot, test a distinct camera or view, not only a translated screenshot. Preserve world identity while reprojecting. Confirm named contact anchors still land on their support surfaces; diagnose depth ordering and perspective separately from contour design. If a consumer continues to draw the object in independent screen coordinates, the shared-contract proof has failed even when its screenshot looks plausible.

Before a seated pose can pass, review the integrated body/furniture contact at the target camera: pelvis and seat, torso/shoulder axis, elbow/wrist/hand, surface reach, support silhouette and occlusion. A still can establish only static claims. Animation/editing require actual consecutive frames and normal-speed playback. Lighting/material require a source ledger, bounded receiver geometry and rendered receiving surfaces. For a close insert, check that the focal item occupies the intended shot scale, the contact shadow follows the same surface/camera, and the UI has no collisions. Sound requires actual audio evidence. Do not aggregate these distinct findings into one PASS.

## Propagation

This case informs S06 Character Artist, S11 Spatial Designer, S12 Lighting & Material, S13 Cinematographer, S19 Film & Animation Auditor, S29 Body Mechanics, S32 Interior Environment, S42 Perspective & Projection, S46 Shadow & Reflection, and S48 Composition & Layout. Each skill retains its specialty; the case is the shared failure record so its methods are not duplicated as competing rules.

## R2–R5 follow-up: projection did not solve artwork quality

On 2026-12-21, four later 1920×1080 Remotion stills used one common camera for each room, furniture, character landmarks and prop. They were reviewed individually at full-frame scale and all remained **artistic FAIL**. Evidence is outside Git in WORLD-EXPLAINED `.../visual-development-PURE-CODE/`:

| Revision | Image SHA-256 | Change tested | Remaining visible defect |
|---|---|---|---|
| R2 | `ce373375484fdb899d5f954ff5c5d62dc08874b09cae9435bc323875e47bccfb` | Closer camera, same projected room relationships | Pendant and tabletop clipping; table dominates; hands are angular marks; seat support and lighting/material integration unclear. |
| R3 | `a5f284e1c5366787bf3a5cc21c9cc0d9df5f18d70ee9b29d6329e0a70421da96` | Wider/lower camera; landscape and sun reprojected from the window plane | Framing landmarks fit, but the character is stiff, faucet cue is weak, palette/materials are flat and attention is split. |
| R4 | `fad8447ae452b1fc2a6099b21870512935c00418640c51cc0f7600b3bacf0927` | Bent elbows, reduced head contour and smoother open-hand boundary | Hair separates from scalp; collar looks detached; fingers still lack a readable hand pose; chair contact is hidden. |
| R5 | `cd8040b03f6a9426c4b0a6e0d158bb4bc5acd1ac162ed6de28422bc55eca903d` | Lower hair anchor, collar seam, table-plane lamp pool | Hair/head seam improves, but collar still kinks at shoulder; hand remains mitten-like; world still reads as flat vector forms with no convincing material/light response. |

The actual R1 image SHA-256 is `6607a10e29b31a18f78a39b1cdef3ad504a2c3881bda882e6c5830d6d1157116`; its wide framing left large empty margins and did not make chair support legible.

### Root-cause update

The common projection method addresses only one failure layer: independent screen-space assumptions. R2–R5 show it is neither an art-direction solution nor a scene acceptance gate. The remaining chain is: authored generic body/hand forms and a weak value/material vocabulary → rigid silhouette and ambiguous contacts → specialist knowledge not translated into shape/pose/receiver design → no comparative shot coverage or style-specific static review → numeric tests passing beyond their scope. A camera can keep a wrong hand, stiff torso or floating collar mathematically consistent.

The candidate studies also exposed a test-coverage defect: the first eight projection/contact tests imported the proposed `SC01_SPACE`, while R2–R5 used a separate experimental record. Those tests did not validate the artwork candidates. WORLD-EXPLAINED now has `shared-space-art-study.test.mjs` with three narrower checks: support anchors across R2–R5, named frame bounds for R3–R5, and R2's explicit candidate-failure status. These passed 3/3. They remain technical checks and do not upgrade any visual status.

The window artwork was initially fixed in pixel coordinates inside a projected aperture. R3 maps its skyline, horizon and sun from normalized window-plane coordinates before projection. This is a verified implementation repair for that opening only. A camera-driven local frame still needs qualitative review after any camera change.

The old storyboard attached an un-narrated cup to the actor in both ordinary-home and chain beats. Removing that prop is a scene-source correction, not a narration change. Tests now prevent its reintroduction in those beats. The actual candidate MP4 has not been rerendered through the production route after this change.

### Research and design learning

The actual 1280×659 *ParaNorman* image on [Pete Oswald's portfolio](https://www.peteoswald.com/paranorman) was inspected at full resolution for research only. Transferable observations include broad-to-small shape hierarchy, foreground/midground/background organization, warm practical-light pools in a darker room, and props positioned as evidence of daily behavior. The R2–R5 artwork misses those qualities: large wall/table masses are uniform, the pendant's glow barely affects nearby surfaces, and the character/props do not yet feel embedded in use. This does not imply imitation of Oswald's rendering or production style. No source art entered the render.

### Revised gate implication

For any future static scene candidate, report separate results for (a) world/camera construction, (b) projected bounds, (c) anatomy and pose, (d) material/light response, and (e) composition/story clarity. A single common-camera render may establish only (a); numeric support/frame tests may establish only parts of (b). Require close-scale hand/face details and an integrated frame before static artistic acceptance. If the narrative does not need a character action, remove an invented action rather than filling the pose for decoration. Do not proceed to rigging, Asset2D admission or production routing until the relevant static art gates pass.

### Status and limits

- R1–R5 static results: **FAIL**.
- Support/frame assertions: **PASS**, exactly within the three tests described above.
- Independent specialist skill competence and generalization to another room/character: **NOT_RUN**.
- Motion, editing, audio perception and full production-route test: **NOT_RUN**. No movement/audio conclusion is inferred from these stills.
- Voice-over remains checksum `5d8c344a25ecc3523ea0f7cced6ca950c567538c2283d6fc9864c08e6491e6d5`; no TTS regeneration occurred.

## R25 integrated production-route checkpoint — 2026-12-21

After the functional-label correction, WORLD-EXPLAINED rendered SC01 R25 through its actual production path. The private candidate is 4,362 frames, 1920×1080, CFR 30 fps, 145.400 s; FFprobe frame count and full FFmpeg decode passed. MP4 SHA-256: `9a8d5330c46e092f2a0ef2639acb5a7c600754ce2c9e826eaba234cc988884d4`. The original voice-over hash remains `5d8c344a25ecc3523ea0f7cced6ca950c567538c2283d6fc9864c08e6491e6d5` before/after; the render manifest records `regenerated=false`. Existing support mix was reused with SHA-256 `392f50055cb560b5bc1fc05dc563762694e693d062b9654bd62dae577e94f4d4`.

The R25 still evidence includes 22 beat-midpoint samples and nine larger key-shot tiles. In those sampled stills, the shot order covers domestic premise, independent/local power, grid-tied PV shutdown, generation/transmission/distribution, balance/frequency/synchronization, return to the house, and the SC02 bridge. The reduced contact sheet shows a consistent authored vector-documentary vocabulary, but this observation does not establish fine-detail quality or temporal behavior. A full normal-speed audiovisual playback and listening review was not completed: native playback access was unavailable and local-file browser playback was blocked. Therefore animation naturalness, cut timing, transition quality, audible mix, and full-scene artistic acceptance remain **NOT_RUN**; the scene remains **PARTIAL**, not accepted. Do not infer these gates from SVG tests, the contact sheet, frame count, or decode.

The SC01-focused test command completed 12/12 tests after the functional protection wording change. This checks declared beat coverage, XML/registry output, selected scientific distinctions and selected state/geometry contracts only; it is not a visual-quality or comprehension verdict. No Asset2D master was admitted. The electric-grid topology remains an L2 candidate with production integration and rights gates open.

