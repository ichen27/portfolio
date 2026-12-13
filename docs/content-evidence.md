# Research evidence — October 13, 2026

The user explicitly rejected associating Agent Queue with agent-harness research. Its copy and public screenshot are removed. Research with measured evidence leads the homepage; experience follows. Launcher, messaging architecture and CAD application notes remain accessible at their existing URLs but are not featured research results.

## Featured studies

- Agent decision-making: existing deal-toy-designs/experiments/long_session_trial/results/analysis.json. `prepare-research.py` publishes an explicit numeric projection, excluding raw conversation, job internals and private runtime paths. Records retain acceptable action sets: E17 accepts build even though the nominal expected_action field says deliver. Five wrong advice outputs, not six. One paired 40-event sequence, no harness ablation, compaction test or general reliability claim.
- Geometry: fusion-recreation/experiments/2026-10-12-shared-topology/topology-comparison.json, all 54 rows and the actual shared-topology.png figure. Per-case topology, area/volume and sample-distance evidence; no global equivalence claim.
- Gaussian splats: apartment-3d-lab runtime output/san-francisco-trained/training-report.json, numeric-only extract. 576 training views, 12 synthetic evaluation views, four checkpoints and scene-specific cleanup. Same evaluation views reused after cleanup; no fresh test-set or physical-accuracy claim. Personal apartment imagery and full model are not copied into this site.
- Chess detector: unchanged historical 61-epoch CSV from lerobot-chess-player d91e36aeca09cfd27115dd931f4907238ab732fe. Dataset: Roboflow-100 chess-pieces-mjzgj v2, CC BY 4.0. Historical validation, not robot gameplay.

Original source filenames and SHA-256 hashes accompany numeric extracts. `scripts/render-research.py` draws the published agent and splat figures from those extracts; no interpolated observations or invented runs. `scripts/render-training.py` draws the detector curves. Figures are clickable for full-resolution inspection.

## Other material
Experience and resume retain the user-provided September CV. Cloudflare writeups derive from the supplied handoffs; full internal documents are not published. The exact active harness project was requested for clarification. The harness page now describes research questions and explicitly distinguishes the existing advice experiment from a future controlled test of the harness itself.

## Handshake benchmark evidence — October 13, 2026

Added /work/handshake-benchmarks/ as the first featured study. Source: private
Dynamo context-directory *delivery-record.json files, inspected on the mini.
Inclusion rule: phase=complete, official.pass_at_5.total=5. All 17 matching
records included; one incomplete record excluded. No selection by outcome.
17 tasks, 85 trials, 7 solves, 78 not solved; histogram [13,1,3,0,0,0].
This is a subset of archived work, not the total authored/accepted task count.

scripts/prepare-handshake.py accepts the private context directory as an argument.
Only anonymous IDs, numeric outcome counts and source-file SHA-256 digests are exported.
Task identities, prompts, hidden tests, solutions, private URLs and raw comments are excluded.
CSV and JSON contain identical rows. scripts/render-handshake.py regenerates both SVG
figures solely from the public JSON with matplotlib. Figure typography remains SVG text.

Important interpretation: not-solved includes timeouts. Three records explicitly
identify an in-progress timeout, and another calls all failures valid while its
summary notes a near-limit timeout. Do not relabel all 78 as semantic failures.
The chart intentionally uses solved/not-solved only. No model ranking, matched
budget claim, generalized success-rate claim or harness-causality claim is made.
Observed solves out of five are not a pass@k probability estimate.

Read-only attempts to re-read the 17 source PRs with the current gh identity
returned repository-not-found. This publication therefore cites archived records,
not live acceptance or current remote state. Public hashes preserve provenance
but do not make the private source documents independently reproducible.

## Portfolio sections — October 13, 2026

User requested dedicated Research, Development and About me sections. Existing five research studies retain their evidence. Development lists the launcher/MCP hub, CAD application and messaging harness, preserving documented maturity labels. Cloudflare work stays linked from experience. The personal copy is directly user-supplied: loves golf, began in 2024, reached a 15 handicap two years later. No extra hobbies or personal claims were inferred from private notes.

## Research comparisons and dedicated pages — October 13, 2026

Supersedes the count-only Handshake presentation and the 40-event decision pilot as the featured evidence.

Handshake: official categories are projected directly from the same 17 private delivery records, with 11 categories, 85 attempts and 7 solves. Four local redesign comparisons are curated from the Dynamo difficulty-methods ledger, whose SHA and per-entry hashes are recorded in handshake-methods.json. M1 formal verification: 2/2 to 2/2; M2 CAD conventions: 2/2 to 2/2; M3 competing evidence scopes: 2/2 to 0/5; M4 archive-specific ML inference: 2/2 to the later fairness-corrected 3/10. Do not substitute the earlier unfair 0/10 or pool local and official observations. Different sample sizes, settings and task revisions prevent causal or model-ranking claims. The separate analytics example (local 0/5 versus official 2/2) comes from the explicit analytics profile ledger entry. Public artifacts omit task identities, prompts, hidden tests and solutions.

Decision runtime: the inspected mcp-hub runtime-v2 evaluation from October 12 contains ten synthetic families × two repetitions × three policies. Numeric fields only are projected from runs.jsonl by prepare-runtime.py. Summary totals are checked against all 60 rows. Same fixtures and deterministic graders, counterbalanced sequential order, all in-runtime calls counted. Astra 20/20, Luna 19/20, hybrid 20/20; estimated USD 0.239360, 0.002614, 0.1866858. Hybrid uses Astra on 26/36 steps; no standalone Decisions-only arm. Reported cost estimates are historical, not current pricing. No generic "advice" labels in the featured page or original pilot figure.

Separate CAD selection replay: original precision-pilot summary supplies 28 cases, rules 21/28, Jev 27/28, independent current-agent baseline 28/28. Only scores, source hash, scope and limitations are published in decision-cad-replay.json. C04 has a defensible alternative; no executed geometry or baseline timing is claimed. The original 40-event paired pilot remains linked as distinct evidence.

Development: canonical registered project READMEs and vault design notes establish ClearFlow, CuseSublets, Far East / Restaurant Call Agent, Personal Inbox / Dot, Launchpad / MCP Hub, CAD, walkthrough prototypes and Enterprise Knowledge Base. ClearFlow and restaurant images are existing public demo screenshots with synthetic content, inspected before copying. No private inbox or apartment photos were copied. Dot's broader approval/drafting service is a design; the implemented inbox is read-only. The marketplace integration of 3D capture is not claimed.

Geometry, reconstruction and vision now explain their role in larger research programs before showing bounded experiments. Apartment context uses the repo's documented 48 RGB versus 357 RGB-D trials and explicitly distinguishes unmatched inputs from a controlled algorithm comparison.

Navigation is now four separate routes, using normal accessible links and aria-current: /research/, /development/, /experience/, /about/. Root mirrors Research. Work pages retain their URLs and return to the appropriate section page.

## December 13, 2026 · selected work

The current profile supersedes the October homepage order and the earlier harness placeholder. The public résumé uses Ivan Chen’s supplied December CV, career notes and project results. Keep aggregate figures, demo screenshots and public research separate from company documents, real member records, private datasets and phone numbers.

- **Cloudflare.** FlareNet won the 2026 Global Intern Hackathon as a team. The CV places 240+ interns at the event across five cities. The flood context comes from Ivan’s own cover letter. No claim of emergency-service deployment.
- **Handshake.** The CV and the October career record agree on 98% code quality across 80+ merge requests. The separate archived study covers 17 tasks and 85 attempts. The 60-run decision-model comparison is a different experiment.
- **Practice.** The supplied December 13 NeetCode dashboard shows 125 overall and 58 within NeetCode 250, including 25 easy and 33 medium. The linked GitHub repository is a sample of solutions. Do not sum the two totals or infer a separate LeetCode count.
- **Slice OS.** The public app manifests list [11 wiki tools](https://github.com/ichen27/slice-wiki/blob/ac744a1d53d6e103d8cc1a09553a30cdd2abf5f4/app/app.json) and [12 scheduling tools](https://github.com/ichen27/slice-interview-scheduling/blob/28cec410d018a147effa444e663ad187c4fd8a60/app/app.json). These are feature counts. No user adoption or time savings were measured. The private skill and firm data stay outside this repository.
- **Nightshift.** [Recorded status and checks](https://github.com/ichen27/nightshift/tree/5d9d3a157f68c26eb3f1553417ec3e82fa94af5b). Reproduce the 115 passing checks with Node 25 and `node --test tests/rules.test.mjs tests/nightly.test.mjs tests/measure.test.mjs tests/report.test.mjs` at that revision. External services in workflow tests use test doubles. The supervised pull request was left open.
- **Understudy.** [Experiment record](https://github.com/ichen27/physical-ai-research/tree/b5cb924877c5e88fe3805b4d27d4edc782219161). Tables 2 and 3 supply the numeric extract in `pickups.json`. Student simulation results have different sample sizes for positive and empty scenes. Count only attempted pickups in the hardware table. Two successful live-camera pickups in three attempts are preliminary observations.
- **SwingScope.** [BallNet training record](https://github.com/ichen27/golf-launch-monitor-ios/blob/6591cdbd16ddc7c718292c3206d96d4f85ac55b5/docs/SHOTS.md). The separate flight study uses the original aggregate `examples/analytics/flight.json`, grouped by date. The target is normalized virtual carry. Physical camera accuracy and outdoor landing accuracy remain untested.
- **Mei.ai and board games.** [Mei.ai](https://github.com/ichen27/mei.ai/tree/6eb13ccf9b81f91a8f2ce0e0fb84bbccd2a0736a) uses a scripted public demo. [Checkers footage](https://github.com/ichen27/lerobot-chess-player/tree/4aa84ca64924437c25b792ed9b9bfc8fcbf01ff0/docs/media) documents an earlier physical prototype, separate from the chess training CSV. No live restaurant traffic or ACT demonstration counts are claimed.

### Media in public/showcase

The original five videos and screenshots below come from Ivan’s public project revisions linked above. These videos are silent H.264 MP4s with a JPEG poster from one second in. Each is user-controlled and has a text description.

| File | Original in source project |
| --- | --- |
| wiki.png | Slice Wiki · docs/images/graph-desktop.png |
| scheduling.png | Slice Interview Scheduling · docs/images/review.png |
| nightshift.png | Nightshift · docs/screenshots/nightshift.png |
| arm.mp4, teacher.mp4, arm-runs.png | Understudy · docs/media/real-student-view.gif, results/pickup/2026-11-24-claw/mujoco-pickup.mp4, docs/figures/real-arm-runs.png |
| golf.mp4 | SwingScope · examples/tracking.mp4 |
| mei.mp4 | Mei.ai · docs/images/walkthrough.webm |
| checkers.mp4 | Little Robot Checkers Player · docs/media/checkers-prototype.mp4 |

MIT notices for Slice Wiki, Interview Scheduling, Nightshift and Understudy appear in [media notices](../public/showcase/NOTICE.txt). Other materials retain their original rights. The SwingScope clip uses synthetic camera footage only.

## Project articles and demos — December 13, 2026

The 20 articles pair the recorded work with an opening example and a discussion of decisions, limits and next tests. The five interactive research views use the existing public data in `public/artifacts/`. The Handshake category filter uses 85 official trials. The table later in the article uses separate local experiments. The runtime, geometry, splat and detector controls select recorded groups, comparisons, checkpoints and epochs.

### Additional public artifacts

| Portfolio asset | Source and scope |
| --- | --- |
| `search-desktop.png`, `page-desktop.png`, `history-desktop.png` | [Slice Wiki sample workspace](https://github.com/ichen27/slice-wiki/tree/ac744a1d53d6e103d8cc1a09553a30cdd2abf5f4/docs/images). The launcher opens these screens alongside the graph and interview review screenshots above. |
| `clearflow.mp4`, `clearflow.jpg` | [ClearFlow recording bar](https://github.com/ichen27/clearflow/blob/86655e9da9ac66e22af532dcb694f63b9119fb25/docs/media/demo.gif), GIF converted to MP4. The real SwiftUI component displays a sample waveform and text. The [media notices](../public/showcase/NOTICE.txt) include its MIT notice. |
| `knowledge.mp4`, `knowledge.jpg` | [Knowledge workspace walkthrough](https://github.com/ichen27/enterprise-knowledge-base-system/blob/7dd9dfc9ad1d922e664c70cfe03683219b497d66/docs/media/walkthrough.mp4) with fictional notes. Retrieval measurements come from the [benchmark record](https://github.com/ichen27/enterprise-knowledge-base-system/blob/7dd9dfc9ad1d922e664c70cfe03683219b497d66/docs/benchmarks.md). |
| `flight/index.html` | [SwingScope offline simulator](https://github.com/ichen27/golf-launch-monitor-ios/blob/6591cdbd16ddc7c718292c3206d96d4f85ac55b5/examples/flight.html). The calculator uses illustrative coefficients. The study reports separate held-out flight results. |
| `bracket.png` | [Rendered bracket and dimensions](https://github.com/ichen27/fusion-recreation/tree/06f1d9ccbba5fe3143fe06bc85b68d5332de3e96/examples/ai-cad/bracket). The interactive plan computes the hole centers and ideal volume analytically. The Rust and WebGL alpha runs separately from the drawing and the older geometry comparison. |

The two new posters are frames from about three seconds into their respective clips. The clips, captures and standalone example retain their original rights.

### Illustrative interactions

Nightshift uses a fictional patch and a subset of the published rules. The inbox, launcher, [sublet search](https://github.com/ichen27/cusesublets/tree/9ceb41ee49d5049d38b84406c55adc63d01a88be), room and Cloudflare business examples run locally with fabricated inputs. They never query internal products. FlareNet illustrates a design question with hand-written reports and annotations. The original hackathon footage and deployment metrics are unavailable. The team award is distinct from the illustrative exercise.

## Slice OS app launcher — December 13, 2026

The [Slice Consulting launcher](https://github.com/sliceconsultingsu/slice-launcher/tree/b95e7356edb6866c6a6b227c569185d8b5cc6365) is the main product. The [member app guide](https://github.com/sliceconsultingsu/slice-launcher/blob/b95e7356edb6866c6a6b227c569185d8b5cc6365/docs/member-apps.md) describes discovery, per-app permissions, preview and live versions, sharing and storage. The [skills guide](https://github.com/sliceconsultingsu/slice-launcher/blob/b95e7356edb6866c6a6b227c569185d8b5cc6365/docs/skills.md) covers reusable instructions. The 23 tools listed above belong to two member apps. They do not represent a platform-wide count. Launchpad is a separate personal project.

The interactive launcher in `components/labs/slice-launcher.tsx` demonstrates search, four access views and opening app walkthroughs. The example catalog combines public Wiki and Interview Scheduling demos with Rate card and Team hours from the launcher's browser tests. The sample membership, event counter and publishing controls are a local simulation. There is no login, agent call, persistent storage or change to the real platform.

All new assets under `public/showcase/slice/` come from the pinned public launcher revision. The [launcher screenshot](https://github.com/sliceconsultingsu/slice-launcher/tree/b95e7356edb6866c6a6b227c569185d8b5cc6365/docs/images/launcher) is `tabs-desktop.png`. The [workspace screenshots](https://github.com/sliceconsultingsu/slice-launcher/tree/b95e7356edb6866c6a6b227c569185d8b5cc6365/docs/images/build) show a blank workspace, live app, preview, version history and sharing roles. All use fictional test records. The Slice mark comes from `platform/public/brand/slice-mark.png`. See the [MIT notice](../public/showcase/NOTICE.txt).
