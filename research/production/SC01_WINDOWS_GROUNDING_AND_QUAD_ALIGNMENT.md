# Production case: SC01 Windows grounding, label and quad-alignment failures

Status: **Repairs PASS within named regression assertions and rendered W05 stills; character and full-scene A/V acceptance PARTIAL/NOT_RUN; locked-audio render BLOCKED (WAV absent on Windows)**
Observed: 2026-12-21 (Windows/OpenCode, EP003 branch base `a516c77`)
Scope: EP003 SC01 visual development. Episode-scoped evidence; transferable as audit method, not as a style or asset.

## Trigger

Rendering all 22 SC01 beat-midpoint stills on Windows and inspecting them at full resolution exposed defects that the existing string-based tests did not assert. The prior Mac R25 candidate passed its tests while containing visible grounding and alignment errors in the actual frames.

## Root causes and corrections

| Defect | Root cause | Correction | Regression evidence |
|---|---|---|---|
| PV cell grid drawn outside the PV panel polygon (ghost panel on wall) | Panel polygon used the full roof quad while the cell grid used a smaller inset quad; the two quads disagreed below the panel's lower edge | One shared quad defines both polygon and grid (same pattern the standalone-PV shot already used correctly) | Test asserts panel path corners equal grid quad corners; W05 still shows flush inset array |
| Pylons ending mid-air; distribution buildings hovering ~110px; house side wall/porch floating | No shared floor datum: each element placed by independent screen y coordinates | Extend legs to the floor/ground line, pin building bottoms to y=843, add a house foundation skirt | Tests assert leg endpoints (792/843), building bottoms, foundation path; stills confirm contact |
| Editorial trace terminating inside the clock face; disconnected legend label | Trace endpoint chosen in screen space without checking the clock geometry it approached | Stop trace before the clock rim; place label beside the trace it names | Test asserts `V612H948`, no `H1118`, label position |
| Compressor label clipped by cabinet; shelf slats through closed doors | Label anchored back toward the cabinet edge; door fronts decorated as if transparent | Anchor labels clear of occluders pointing at the part; closed doors stay closed | Test asserts label x and absence of slat pattern |
| New wall panel covering the shot title | Insert placed by local coordinates without checking the title block reserved by the shot layout | Move insert below reserved title area; re-aim leader at route start | Test asserts group transform; still confirms title clear |
| Faceless front-reading seated figure | Back-view intent undermined by a large exposed skin ellipse (face read) and a hand that did not touch the cup | Hair covers the back of the head to the nape; ears break the silhouette; back seams instead of front placket; hand moved into cup contact | Still review: reads as back three-quarter; multi-view benchmark still NOT_RUN |

## Generalizable method

1. **Render-then-read beats string tests.** For every shot, render the actual frame and inspect it at full resolution before claiming a gate. Coordinate assertions (floors, quads, label boxes) should encode the same relationships the eye checks: shared corners, feet-on-floor, label-clear-of-occluder, trace-stops-before-target.
2. **One datum per relationship.** Panels: one quad for polygon + grid + mounts. Grounding: one floor line per shot that buildings, pylons and houses must land on. Labels: anchor beside the thing named, never across an occluder.
3. **A repair can introduce a defect.** The first PV fix (shadow + standoffs) created a second ghost shape; the wall-panel fix initially covered the title. Re-render and re-read after every repair, especially the shot just repaired.
4. **Scope the character claim.** A single-view seated back figure with breathing and a head-tilt state is evidence for that view only. It is not an anatomy pass, grip benchmark or reusable master (Asset2D admission remains NOT_RUN).
5. **Audio lock is a filesystem fact, not a document.** On a new machine, verify the locked WAV by SHA-256 search before any audio-dependent work; a document naming the hash does not make the file present, and an older same-episode voice set must never be substituted silently.

## Propagation

Informs S19 Film & Animation Auditor, S06/S29/S42 (spatial), S12 Lighting/Material (contact shadow ≠ contact geometry), S11/S48 (layout/title reservation), and the professional-film-animation-auditor checklist. No new skill created; existing skills deepened with this case.

## Open conditions

- Locked-voice render, word re-binding and final loudnorm: BLOCKED until the locked WAV is transferred to Windows.
- Character generalization (front/profile/grip/multi-view): NOT_RUN.
- Transfer of grounding assertions to other episodes/scenes: NOT_RUN.
