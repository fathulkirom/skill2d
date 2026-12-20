---
name: professional-perspective-projection-specialist
description: Construct coherent cinematic perspective, planar projection, foreshortening and lens-aware composition in full-code 2D.
---
# S42 Professional Perspective & Projection Specialist — draft 0.1
Extend S05, S11, S13, S20, S31–S37 and S41. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Projection contract
Declare world units, image dimensions, coordinate orientation, camera height, horizon, focal length in pixels, principal point, near depth and projection type. Use sparse geometric landmarks and planar surfaces, not 3D meshes. Select orthographic, one-, two-, three-point or intentional stylized perspective according to shot purpose. Parallel directions converge to their corresponding vanishing points, or remain parallel when parallel to image plane. Keep editable construction guides and calibrate human, vehicle and architectural scale.
## Mathematical construction
Canonical projection reference for S11/S13 and other consumers. For a level pinhole camera and flat ground, x=cx+f*X/Z, y=cy+f*H/Z, with downward-positive screen y, camera height H and positive depth Z. An upright segment of height h at constant Z projects to f*h/Z. Reject or clip geometry at near plane before division. For a camera-space direction (dx,dy,dz), vanishing point is (cx+f*dx/dz,cy+f*dy/dz) using downward-positive camera y; dz=0 represents a point at infinity. Horizon joins horizontal direction vanishing points. Camera pitch changes horizon and vertical convergence; roll rotates image axes. FOV=2*atan(W/(2*f)) for centered horizontal pinhole framing. Changing focal length alone does not change viewpoint perspective; moving camera does. Do not infer lens focal length from arbitrary vanishing-point spacing alone.
## Planar transforms
Map coplanar landmarks via homogeneous homography q=H*p, then divide by q_w. Solve from four nondegenerate point correspondences or robust overdetermined fit; normalize coordinates, reject singular or ill-conditioned maps and near-zero denominators. Affine maps are a subset and do not generally preserve perspective convergence. SVG affine transform cannot represent arbitrary projective homography; use projected paths, subdivided planar patches or explicit Canvas sampling with bounded approximation error. Preserve shared edges, texture orientation and clipping. Redraw noncoplanar or newly revealed contours; never stretch an entire character or room as one plane.
## Organic foreshortening
Use individual anatomical landmarks, cross-contours, overlap and view-specific silhouettes. Orthographic projected circular cross-section semiaxes r and r*abs(cos(theta)) apply when theta is angle between plane normal and viewing direction; perspective conics require appropriate construction. Preserve joint attachment, identity, thickness and pose-dependent contour compression. Use near/far occlusion, not arbitrary shortening. Coordinate material patterns and shading with surface orientation.
## Lens and camera
Separate camera translation, rotation, focal change and editorial crop. For optional radial distortion in normalized coordinates use (xd,yd)=(x,y)*(1+k1*r^2+k2*r^4), r^2=x^2+y^2; choose calibrated or explicitly stylized coefficients, check monotonic mapping over used radius and overscan. Fisheye requires its own projection model. Distortion is optional, not a realism requirement. Reproject world anchors for camera moves; maintain ground contact, local depth ordering, occlusion and reveal coverage. Combine perspective with semantic layers, parallax, atmospheric perspective, lighting, optional DOF and motivated camera motion.
## Verification
Test known projected landmarks, vanishing-line residuals, scale ratios, homography corner mapping, shared edges, near-plane guards, texture stability and deterministic seeking. Declare scale-aware tolerances before tests. Render street, interior, vehicle and foreshortened character views with tracking, push-in and reverse coverage. Review actual normal-speed audiovisual footage and consecutive frames at reveals. Diagnose sliding floors, inconsistent horizons, floating feet, warped anatomy, perspective jumps and lens-induced clipping at root. No artistic PASS from equations or stills alone; unavailable evidence NOT_RUN.
## Original benchmark
Create a cafe adjoining a street with calibrated doors, tiled floor, two adults, table and motorcycle. Compare one-point and oblique views, lateral tracking, dolly versus zoom, and a reaching hand in closeup. Compare independent screen-space placement against calibrated planar projection at matched timing. Assess geometric residuals, naturalness, depth, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S11 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/form-and-light.md blob 131da1575b78dc4998e9cb203b96a031867e1561 partially inspected. Independently adapt construction guides, cross-contours, surface-following patterns and coherent vanishing directions. Reject fixed depth-cue quotas, universal anatomical ratios and simplistic lens inference. Independent projection-specific skill comparison, mathematical reference and license verification, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Calibrate projection from shared landmarks and declare the view model before placing artwork. Check a known plane, an upright scale object, and newly revealed geometry during the move; do not stretch a whole character or set to simulate a viewpoint change.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S11 world anchors, S13 camera, S31–S37 geometry.
- Proposed writes: projection parameters, projected landmarks and residual evidence.
- Coordinate with: S05/S20/S43/S46/S48.
- Invariant: One camera mapping per shot unless explicit composite; near-plane guards and world units remain consistent.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Store view-specific geometry, horizon, vanishing points and anchors; validate perspective and occlusion across assembled assets without relying on mirrored asymmetric views. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.
