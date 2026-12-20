# Production tool and asset license manifest

Inventory is for the tested local versions. It is not a legal determination of owner/entity eligibility or distribution obligations.

| Component | Version/build | License basis | Use in this work | Review state |
|---|---|---|---|---|
| Remotion and `@remotion/cli` | 4.0.550 | Remotion proprietary terms | Local composition and MP4 rendering | Owner/entity eligibility must be confirmed before production use or redistribution. [Remotion license FAQ](https://www.remotion.dev/docs/license/faq). |
| React / React DOM | 19.3.1 | MIT | Component runtime | Version locked; package metadata/license should be retained with any redistribution. |
| Matter.js | 0.20.0 | MIT | Optional matched T04 candidate only | [Upstream LICENSE](https://github.com/liabru/matter-js/blob/master/LICENSE). No package artifact copied into the repository. |
| `d3-scale` | 4.0.3 | ISC | Optional matched T07 candidate only | [npm release metadata](https://www.npmjs.com/package/d3-scale). No package artifact copied into the repository. |
| FFmpeg / FFprobe | host `9.1` build | LGPL plus enabled GPL components in host build | Render and local technical QA | Build configuration and redistribution obligations require separate review. |
| Audio files in `a05-production/public/audio/` | local generated WAV | Original synthetic waveforms produced locally for this benchmark | T09/T10 sound beds and cues | No external recording or audio API used. |
| Typography / visual assets | system sans and Georgia fallbacks; SVG authored in source | No external image, footage, or font file embedded | Local vector composition | Font substitution/availability may vary across systems. |

No API, paid service, external footage, generated image/video, 3D model, or imported artwork was used. `package-lock.json` pins the dependency graph. `npm audit --omit=dev` reported five moderate advisories within Remotion's transitive CLI/studio tooling and `semver`; the offered automated fix pointed to an incompatible Remotion CLI downgrade. No audit fix was applied.
