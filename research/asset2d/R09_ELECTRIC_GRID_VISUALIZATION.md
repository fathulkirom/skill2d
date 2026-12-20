# R09 — Electric-grid visualization through original 2D code

Research accessed: 2026-12-21 (Asia/Makassar)

## Scope and limits

Support the production of a conceptual illustration for generation, substations, transmission, distribution, loads and local resources. This is not electrical engineering design, voltage calibration or protection study. Do not generalize one utility's topology to all grids.

## Primary sources inspected

- U.S. Department of Energy, *Foundational Course on Electricity Grid Basics*, slide 7. The source shows a teaching chain from generation through a step-up transformer, transmission, a transformer/subtransmission stage, distribution transformers and loads. It also shows U.S.-example voltage values that this module does not reuse. <https://www.energy.gov/sites/default/files/2013/04/f0/DOE-IE_%20Foundational_Electricity_Grid_Basics_PresentationSlides.pdf#page=7>
- U.S. Department of Energy CESER, *How It Works: Electric Transmission & Distribution and Protective Measures* (2023). It distinguishes generation, transmission and distribution, and describes substations and transformers at network transitions. <https://www.energy.gov/sites/default/files/2023-11/FINAL_CESER%20Electricity%20Grid%20Backgrounder_508.pdf>
- U.S. Department of Energy, *Electricity Grid Basics — Text Version*. It distinguishes circuit breakers, which interrupt current in a fault, from disconnect switches, which isolate equipment and have low current-interruption capability. <https://www.energy.gov/documents/doe-iefoundationalelectricitygridbasicstextversionpdf>
- NERC, *Lessons Learned: Transformer Ground Differential Relay Misoperation*, figure 1. This primary industry report is useful evidence of a real one-line arrangement, but its detailed ring-bus, feeder and voltage example is specific to one system. <https://www.nerc.com/globalassets/programs/event-analysis/lessons-learned/ll20200401_transformer_ground_differential_relay_misop.pdf#page=2>

## Applied visual method

1. Decide whether the shot depicts a **physical environment** or a **topological explanation**. A diagram can simplify topology; a physical setting should retain a plausible ground plane, scale and equipment relationships.
2. For a causal explanation, make energy/information flow a separate semantic layer over stable equipment. Give state transitions to nodes and links, so an outage, protection operation, isolated resource and restoration can be distinguished without redrawing the entire set.
3. Keep generator, transformer, transmission conductor, breaker, distribution transformer and load forms distinct. A transformer changes voltage; it does not generate energy. A breaker and a disconnect switch do not share the same operation.
4. Use generic labels or omit values when the jurisdiction and system are not specified. Never invent a voltage, rating, flow direction, protection sequence or universally valid restoration order.
5. Organize SVG with stable IDs and named semantic groups. Use camera/framing, value separation and controlled line weight so a viewer can follow the causal path at final output size. Do not shrink the whole story into an information-card dashboard by default.
6. Review all discrete asset states and their transitions at normal speed in the consuming composition. A static PNG can show geometry and contrast but cannot prove flow timing, edit rhythm or causal comprehension.

## EP003 transfer

EP003 is a global hypothetical scenario. The original Asset2D record `asset2d.graphics.electric-grid-topology@1.0.0` is a stylized, label-free, non-scale illustration informed by the sources above. The state names `energized`, `cascade`, `dark`, `islanded` and `restoring` are editorial shorthand, not claims that a specific real network behaves identically. Its output is not a real system diagram.

## Evidence boundary

Sources were accessible on the stated date; no source illustration or code was copied. The Asset2D candidate has rendered state previews and technical/catalog checks. The comprehensive EP003 sequence integration and owner rights approval are tracked separately. Model generalization, cross-platform rendering and professional audience comprehension remain NOT_RUN.
