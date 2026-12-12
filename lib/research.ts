import { PERSON_NAME, SITE_URL } from "@/lib/seo";

export const RESEARCH_ROUTE =
  "/research/prompt-driven-2-5d-character-animation";
export const RESEARCH_INDEX_ROUTE = "/research";
export const HOSTED_PDF_ROUTE =
  "/research/prompt-driven-2-5d-character-animation.pdf";

export const PAPER = {
  slug: "prompt-driven-2-5d-character-animation",
  route: RESEARCH_ROUTE,
  url: `${SITE_URL}${RESEARCH_ROUTE}`,
  hostedPdfRoute: HOSTED_PDF_ROUTE,
  hostedPdfUrl: `${SITE_URL}${HOSTED_PDF_ROUTE}`,
  title:
    "Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces: A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction",
  shortTitle:
    "Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces",
  subtitle:
    "A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction",
  seoDescription:
    "Preprint by Aryan Chaudhary (NIMS University, 2026). Proposes a prompt-driven workflow and paired evaluation framework for single-image 2.5D cursor-aware character animation in web interfaces. DOI: 10.6084/m9.figshare.35305939.",
  author: PERSON_NAME,
  affiliation: "NIMS University",
  department: "Artificial Intelligence and Machine Learning (AIML), NIMS University",
  roles:
    "Creative Director & Designer, Co-Founder & CTO at Meilysian, Founder of Doctor Codiey",
  year: "2026",
  publishedDateIso: "2026-12-12",
  publishedDateTimestamp: "2026-12-12T14:45:45Z",
  publishedDateHighwire: "2026/12/12",
  publishedDateDisplay: "12 December 2026",
  publicationType: "Preprint",
  peerReviewStatus: "Not peer-reviewed (Preprint)",
  repository: "figshare",
  doi: "10.6084/m9.figshare.35305939",
  doiUrl: "https://doi.org/10.6084/m9.figshare.35305939",
  versionedDoi: "10.6084/m9.figshare.35305939.v1",
  figshareRecordUrl:
    "https://figshare.com/articles/preprint/Untitled_Item/35305939?file=72521470",
  pdfUrl: "https://ndownloader.figshare.com/files/72521470",
  pdfFilename: "Character-Animation-Revised.pdf",
  pdfPages: 10,
  language: "en",
  abstract:
    "Integrating a pointer-responsive portrait into a website requires preserving both the artwork and the behavior of the host page. This paper proposes a workflow in which a multimodal agent receives one raster image and one instruction, prepares a layered rig and integrates it into a responsive page. The author reports a preliminary functional check of a website generated from a single prompt in Google Antigravity. Source inspection identifies per-eye tracking, damped head motion and blinking. The code uses yaw and pitch where the planar design specifies tilt. The extent of automated layer preparation remains unverified. A paired evaluation would compare manual and agent-assisted builds, record human repairs and assess visual defects, response timing and page behavior. The comparative and participant studies remain prospective.",
  keywords: [
    "2.5D animation",
    "image decomposition",
    "gaze control",
    "multimodal agents",
    "web interfaces",
  ],
  researchQuestions: [
    {
      id: "RQ1",
      question:
        "How reliably can the agent prepare usable layers across styles and degrees of occlusion?",
    },
    {
      id: "RQ2",
      question:
        "Can bounded pupil motion and a delayed head tilt convey gaze without a 3D mesh?",
    },
    {
      id: "RQ3",
      question:
        "How often does one instruction yield a working page change with no human edits?",
    },
    {
      id: "RQ4",
      question:
        "Relative to manual authoring, what changes in effort, visual quality, usability and runtime cost?",
    },
  ],
  sections: [
    {
      number: "1",
      title: "Introduction",
      paragraphs: [
        "Consider a homepage on which a character follows the pointer from a headline to a sign-up button. A designer can describe the interaction in one sentence. In 2.5D animation, overlapping image layers move to suggest depth. Preparing the character requires identifying the pixels that form each pupil, reconstructing the surface it conceals and limiting head rotation to avoid exposing seams.",
        "A second problem arises when the browser window narrows. The portrait may move below the headline while its eyes still point toward a location measured in the previous layout. A convincing animation can therefore fail when embedded in a responsive page.",
      ],
    },
    {
      number: "2",
      title: "Motivation and problem",
      paragraphs: [
        "Bunraku produces an editable character from a single illustration [1]. Its companion demonstration couples both eyes and the head to the pointer [2]. How much human intervention does it take to integrate that behavior into an existing site while preserving its functions?",
        "The unit of evaluation is one attempted page change. Success requires the requested behavior, visually coherent artwork and continued operation of the original interface. A static fallback protects the visitor but counts as an incomplete animation. The protocol tracks the costs of rig preparation and integration separately.",
      ],
    },
    {
      number: "3",
      title: "Related work",
      paragraphs: [
        "This targeted review covers single-image rigging, gaze control and animation authoring. It compares the inputs, outputs and evaluation tasks of selected publications, preprints and demonstrations available through 12 December 2026. Its scope does not support a claim of priority.",
      ],
      subsections: [
        {
          number: "3.1",
          title: "From drawings to movable parts",
          paragraphs: [
            "Smith et al. [3] animate drawings of human figures by retargeting motion to bodies with unusual proportions. Portrait animation poses a finer segmentation problem. In Figure 1, a small shift of the iris can reveal pixels previously hidden by the pupil or by the knitted hood.",
            "Morimoto et al. [4] combine rigid deformation with texture switching, given divided artwork and assigned joints. A closed-eye texture could serve the same purpose here. The additional authoring task is to infer which pixels and pivots the motion requires from a flattened portrait.",
            "Lee and Liu [5] reconstruct an A-pose mesh for 3D character rigging. The proposed controller instead limits the motion to a range supported by one view, avoiding the need to reconstruct an entire body.",
          ],
        },
        {
          number: "3.2",
          title: "Layers and missing pixels",
          paragraphs: [
            "Segment Anything [6] can propose masks from spatial prompts. A mask identifies a visible region. It does not tell the renderer what should appear under that region when it moves. LaMa [7] uses Fourier convolutions to incorporate distant context when filling large holes. A plausible fill can still change an artist’s intended eye shape.",
            "See-through [8] decomposes an anime illustration into layers, fills hidden regions and infers drawing order. These operations address the preparation stage directly. A comparison with See-through must distinguish the quality of the layers from the work required to adapt them to a browser controller.",
          ],
        },
        {
          number: "3.3",
          title: "Editable portrait rigs",
          paragraphs: [
            "CartoonAlive [9] constructs Live2D facial blendshapes and estimates their weights from portrait landmarks. The proposed rig uses explicit masks, pivots and motion bounds so that a reviewer can trace an error in a rendered gaze pose back to a particular layer or constraint.",
            "Bunraku [1] is the closest precedent. It derives meshes from ordered layers and predicts vertex displacements jointly across layers. Its authors demonstrate four simultaneous pointer controls and describe layer separation when additional controls were applied at full amplitude [2]. This motivates testing combined poses as well as each control in isolation.",
          ],
        },
        {
          number: "3.4",
          title: "Where a character looks",
          paragraphs: [
            "Pejsa, Mutlu and Gleicher [10] describe controls for stylized gaze and exaggerated anatomy. Goudé et al. [11] use saliency maps and attention to guide gaze in a scene. Here the pointer supplies a target directly. The narrow apertures in Figure 1 constrain how that target can be conveyed. Whether the response appears attentive or distracting remains a perceptual question.",
          ],
        },
        {
          number: "3.5",
          title: "Animation and software agents",
          paragraphs: [
            "Decomate [12] groups SVG elements by meaning and translates motion prompts into web animation code. A flattened raster image lacks those object boundaries. AnyAni [13] supports iterative design, implementation and interpretation of animation code. Here the primary endpoint is completion after one instruction, with subsequent human input recorded separately.",
            "SWE-agent [14] demonstrates repository navigation, code editing and test execution. A passing build alone cannot establish whether the pupil is occluded by the correct eyelid. The proposed protocol therefore combines software tests with inspection of rendered poses.",
            "The comparison turns on what counts as completion. A usable asset, a convincing demonstration and a working code change each provide different evidence about the cost of integrating an interactive character.",
          ],
        },
      ],
    },
    {
      number: "4",
      title: "Research gap",
      paragraphs: [
        "The reviewed studies leave open how often one prompt and a raster portrait yield a usable change to a responsive site, and where human repair becomes necessary. A character can follow the pointer correctly while intercepting clicks on the button beneath it. A rendering test alone would miss that failure.",
        "The contribution is a workflow and a paired evaluation protocol. Each attempt links the intermediate artwork, rig, page changes and repair history to the same acceptance tests. This makes it possible to distinguish an asset defect from a mapping error or a page regression. The underlying methods for decomposition, gaze and coding are established [1], [8], [9], [13], [14].",
      ],
    },
    {
      number: "5",
      title: "Objectives and questions",
      paragraphs: [
        "RQ1. How reliably can the agent prepare usable layers across styles and degrees of occlusion?",
        "RQ2. Can bounded pupil motion and a delayed head tilt convey gaze without a 3D mesh?",
        "RQ3. How often does one instruction yield a working page change with no human edits?",
        "RQ4. Relative to manual authoring, what changes in effort, visual quality, usability and runtime cost?",
      ],
    },
    {
      number: "6",
      title: "Proposed methodology",
      paragraphs: [
        "For the proposed comparison, the agent receives a clean copy of the site and a flattened portrait. Reference masks and evaluation traces remain outside its workspace. All portraits share the following planned test prompt:",
        "“Place this character beside the sign-up form. Let its eyes follow the pointer, tilt its head slightly and blink. When the pointer leaves, let it settle. Keep the form usable.”",
        "The workflow in Figure 2 records each intermediate asset, tool version and error. A duplicated iris calls for a revised eye base, whereas a blocked button calls for a change to the page integration. Each retry remains part of the original attempt, preserving both the initial failure and the cost of correction.",
      ],
    },
    {
      number: "7",
      title: "System architecture",
      paragraphs: [
        "The agent prepares a patch at build time (1 Inspect image → 2 Separate layers → 3 Prepare rig → 4 Map the pointer → 5 Add idle motion → 6 Integrate on site → 7 Validate patch → Output). The browser consumes the saved rig and motion settings. Only a validated patch qualifies as a completed integration. The original image remains available on every failure path.",
      ],
      subsections: [
        {
          number: "7.1",
          title: "What the agent receives",
          paragraphs: [
            "The agent records the site layout, baseline test results and permitted files. It translates the instruction into observable behaviors and infers the intended placement from the page structure.",
            "If two forms match the request, a clarification counts as an intervention. Selecting the wrong form fails the placement check even when the animation appears correct.",
          ],
        },
        {
          number: "7.2",
          title: "What the browser receives",
          paragraphs: [
            "The patch contains transparent layers, a rig description, scoped styles, a JavaScript controller and tests. The rig records source dimensions, layer order, parent links, local origins, pivots, masks and limits.",
            "The controller loads the rig locally. Existing models can prepare the assets and code at build time without a remote inference call in the animation loop.",
          ],
        },
      ],
    },
    {
      number: "8",
      title: "Proposed technical implementation",
      paragraphs: [],
      subsections: [
        {
          number: "8.1",
          title: "Finding a usable motion range",
          paragraphs: [
            "The agent locates the face, head contour, neck, torso, eye contours, irises, pupils and lids. It records overlaps and flags profile views, hidden pupils and reflections that could be mistaken for eyes.",
            "A narrow opening may still permit a short horizontal glance. If no safe range remains for a required eye, the agent should preserve the source and record which landmark or mask requires review.",
          ],
        },
        {
          number: "8.2",
          title: "Preparing the layers",
          paragraphs: [
            "A segmentation tool would propose masks [6]. Each crop would retain its offset in a shared source canvas. The agent would remove the original iris and pupil from the eye base, complete the exposed sclera and keep a mask of all inferred pixels [7], [8].",
            "At rest, the layers should reproduce the source. Inspecting both limits of travel can reveal a second pupil concealed in the neutral pose. The hood must remain in front of the eye across the poses in Figure 3.",
          ],
        },
        {
          number: "8.3",
          title: "A small, explicit rig",
          paragraphs: [
            "The eyes and hood attach to the head, which pivots near the neck. The neck attaches to the torso. The iris, pupil and highlight move together, clipped to the eye opening. The lids and knitted rim in Figure 1 remain in front of the moving group.",
            "The initial rig uses a transparent cutout for each moving part and groups parts that share a pivot. If a neck seam opens, a local triangular mesh could distribute displacement across a strip of fur. Inverted triangles invalidate a pose. A later articulated reach might require inverse kinematics, but a single neck pivot needs no chain solver.",
          ],
        },
        {
          number: "8.4",
          title: "Procedural motion",
          paragraphs: [
            "A seeded schedule controls irregular blinks. The lids close, pause briefly and reopen to the original aperture. A small breathing cycle moves the chest. Idle tilt diminishes during tracking. Validation includes each control alone and the most extreme combined pose.",
          ],
        },
        {
          number: "8.5",
          title: "Web integration",
          paragraphs: [
            "The original HTML image reserves space during decoding and retains its accessible name. The overlay uses scoped CSS, ignores pointer hits and stays hidden from assistive technology.",
            "A passive pointermove listener stores viewport coordinates [15]. While active, the requestAnimationFrame loop [16] updates the head pose, maps the pointer into each eye and writes transforms. Scroll and resize events invalidate layout geometry. Unmounting cancels the pending callback and removes listeners.",
          ],
        },
        {
          number: "8.6",
          title: "Validation and fallback",
          paragraphs: [
            "Validation covers the build, original interactions, gaze, resizing, focus loss and remounting. A missing asset or invalid transform restores the still image. A failed test blocks acceptance. The design honors prefers-reduced-motion by showing the still image [17] and provides a keyboard-accessible pause control for ongoing motion [18].",
          ],
        },
      ],
    },
    {
      number: "9",
      title: "Cursor mapping and motion dynamics",
      paragraphs: [],
      subsections: [
        {
          number: "9.1",
          title: "Coordinate convention",
          paragraphs: [
            "The planar controller in Figure 4 uses viewport coordinates p = (clientX, clientY) in CSS pixels, increasing right and down. For eye i, Ti maps source pixels into this viewport. It includes crop offset, head pose about its pivot, scale and layout translation, excluding pupil motion. Section 12.1 describes the prototype’s different mapping.",
            "dᵢ = Tᵢ⁻¹(p) − cᵢ  (1). If Tᵢ(z) = Aᵢz + tᵢ, Eq. (1) applies the inverse of Aᵢ to (p − tᵢ) before subtracting the local resting center cᵢ. A singular map triggers fallback. The displacement dᵢ and tolerance ε > 0 are in source pixels.",
            "uᵢ = dᵢ / max(‖dᵢ‖, ε)  (2). The norm is Euclidean. For ‖dᵢ‖ ≤ ε the target is the resting center and Eqs. (2)–(5) are bypassed. Otherwise Eq. (2) gives a unit vector, and the gain in Eq. (3) saturates at a distance Rᵢ > ε: gᵢ = min(1, ‖dᵢ‖ / Rᵢ)  (3).",
          ],
        },
        {
          number: "9.2",
          title: "Keeping the pupil inside",
          paragraphs: [
            "Erode the open-eye mask by the pupil footprint to obtain admissible centers. Fit an axis-aligned ellipse centered at cᵢ with positive radii a and b in source pixels. Verify that the entire ellipse lies within that set. The eye index is suppressed in Eq. (4).",
            "ρ = [(uₓ / a)² + (uᵧ / b)²]⁻¹/²  (4). Substituting the ray (ρuₓ, ρuᵧ) into the centered ellipse gives the boundary distance ρ in Eq. (4). Since the gain lies in [0, 1], the target in Eq. (5) stays within the ellipse: qᵢ = cᵢ + gᵢ ρᵢ uᵢ  (5).",
            "For a positive horizontal displacement of Rᵢ/2 outside the tolerance, ρ = a and the target moves by a/2. The rendered translation is the filtered center minus the resting center, in the same local frame.",
          ],
        },
        {
          number: "9.3",
          title: "Time-based interpolation",
          paragraphs: [
            "Let x be the current local pupil center and τ > 0 the response time in seconds. Convert the difference between consecutive frame timestamps from milliseconds to seconds (Δt ≥ 0). With q fixed over one step, Eqs. (6) and (7) give exponential smoothing: α = 1 − exp(−Δt / τ)  (6), and x_next = (1 − α) x + α q  (7).",
            "The update is a convex combination, so admissible endpoints yield an admissible center. A rig change requires reprojecting the previous center if it falls outside the new ellipse. Blinking changes visibility through the lid mask while the travel region remains fixed.",
          ],
        },
        {
          number: "9.4",
          title: "A slower head response",
          paragraphs: [
            "Let θ denote in-plane tilt in radians. Divide the horizontal pointer offset from the resting face center by a positive reference width in the same units and clamp to [−1, 1] to obtain h. The target is θ_d = θ_max h. Equation (8) models a unit-inertia damped spring: θ″ + 2ζωθ′ + ω²(θ − θ_d) = 0  (8).",
            "Primes denote time derivatives. The natural frequency ω is positive (rad/s), and ζ is dimensionless. The proposed tilt uses critical damping (ζ = 1) and 1/ω > τ. Integrate angle and angular velocity in small substeps and clamp tilt to the rig limits. On exit, restore neutral gaze and tilt targets. Pause in hidden tabs and reset the clock on return.",
          ],
        },
      ],
    },
    {
      number: "10",
      title: "Proposed experimental design",
      paragraphs: [],
      subsections: [
        {
          number: "10.1",
          title: "Inputs and reference data",
          paragraphs: [
            "Table 1 defines the planned comparison. The pilot would use twelve original or licensed portraits crossing two styles (flat artwork and shaded 3D-style renders) with three eye conditions (clear, partly covered and oblique). Each combination would contain two different characters. Two additional images would be reserved for tuning before the protocol is fixed.",
            "One portrait in each combination would have a layered source, flattened before any workflow receives it. These six withheld sources permit a comparison against known pixels. For the remaining six images, a reviewer could judge continuity, but the original hidden texture would be unknown.",
            "Before generation, two reviewers would annotate eye contours, pupil centers, lid corners and neck anchors on the evaluation copies. Disagreements would be recorded and ambiguous boundaries resolved before scoring. The workflows would have no access to these annotations.",
          ],
        },
        {
          number: "10.2",
          title: "Matched tasks",
          paragraphs: [
            "The proposed test site contains navigation, a sign-up form and a button near the character. The repository revision, placement, prompt, image resolution and acceptance tests remain fixed. Each attempt starts on a clean copy. The order of manual and agent builds is counterbalanced across portraits.",
            "The protocol allows 30 minutes per build and at most two automatic repair attempts within that budget. The unassisted outcome is recorded before up to ten additional minutes of human correction. Timeouts and rejected inputs remain in the denominator.",
            "Each portrait contributes one manual build and one agent build to the primary comparison. Two additional agent runs on one preselected portrait from each eye condition would assess run-to-run variation separately. These sample sizes and time limits are design choices for future evaluation.",
          ],
        },
        {
          number: "10.3",
          title: "Workstation and test harness",
          paragraphs: [
            "The planned setup comprises a laptop, mouse, local development server, image editor, browser automation tool and screen recorder. Record CPU, GPU, memory, display refresh rate, device pixel ratio, browser version, model identifiers and tool costs. Log remote inference time separately.",
            "Test a desktop layout at 1440 × 900 CSS pixels and a narrow layout at 390 × 844. Check a second browser on a preselected subset. A narrow viewport cannot establish behavior on a physical phone. Report emulated and physical tests separately.",
          ],
        },
        {
          number: "10.4",
          title: "Replaying the interaction",
          paragraphs: [
            "After a warm-up, replay the same 30-second trace three times. Include center holds, eight radial steps, a slow circle, rapid reversals, scrolling, resizing and pointer exit. Store the path relative to the displayed face. Use the same blink seed across paired runs. This requires a deterministic replay mode beyond the prototype’s random scheduling.",
            "Run a second pass with blinks and idle motion disabled for geometry scoring. Exercise keyboard navigation, touch emulation, pause, reduced motion and a missing asset in separate integration tests.",
          ],
        },
      ],
    },
    {
      number: "11",
      title: "Evaluation metrics and analysis",
      paragraphs: [],
      subsections: [
        {
          number: "11.1",
          title: "Cursor response",
          paragraphs: [
            "Table 2 defines the planned measurements. For each isolated pointer step, record handler entry t_in and the first transform write t_write at which a pupil has moved at least 10% of the intended displacement along the step. Use the same monotonic millisecond clock for both timestamps: L = t_write − t_in  (9).",
            "Equation (9) measures handler-to-write delay. Exclude zero-length steps and count a response as missed if the threshold is not reached before the next step. The Event Timing API excludes continuous pointermove events [19], so this interval requires explicit instrumentation.",
            "This metric excludes input delay and does not measure screen presentation. To estimate visible delay, film the screen at high speed and count frames from the first visible cursor movement to the corresponding pupil response. Report camera frame duration and display refresh rate.",
          ],
        },
        {
          number: "11.2",
          title: "Tracking error",
          paragraphs: [
            "Sample the final 200 ms of each one-second hold. For the affine controller, map the observed pupil center y back to local coordinates using the pose at capture. Independently derive the reference target r from the annotated eye and commanded displacement. For a perspective renderer, a calibrated projection is required before these errors can be compared.",
            "eⱼ = ‖yⱼ − rⱼ‖ / wⱼ  (10), and E = (e₁ + … + eₙ) / N  (11). Equation (10) normalizes each valid eye sample j by its positive reference eye width wⱼ. Equation (11) averages the N valid samples per portrait. Report 100E as a percentage of eye width. Record lost pupils and occlusions separately. If N = 0, the error is undefined. Plot moving and settled errors separately to distinguish lag from persistent spatial offset.",
            "Reporting rule. Summarize repeated traces within each portrait before reporting paired differences, their median and interquartile range. Frames from one portrait are dependent observations. For the perceptual pilot, retain the pairing within each participant.",
          ],
        },
        {
          number: "11.3",
          title: "Perceptual and usability pilot",
          paragraphs: [
            "Subject to any required ethics review, the proposed pilot would invite twelve consenting adults to view six pairs of short clips, one pair per image category. Presentation order would be counterbalanced and workflow labels hidden. Each pair would share the same pointer path and playback speed. Only functioning pairs would enter this comparison, with exclusions reported.",
            "Participants would rate “How natural did the movement look?” from 1 (very mechanical) to 5 (very natural), then identify any distracting motion and explain what drew their attention. In a separate live task, each participant would locate and activate the sign-up control with the character static and moving. Order would alternate. The measures are task time and misclicks.",
            "Paired ratings and individual preferences would identify recurring concerns. Naturalness ratings alone cannot establish whether a viewer correctly inferred the intended gaze direction in RQ2. A convenience sample limits generalization.",
          ],
        },
        {
          number: "11.4",
          title: "Decision rules",
          paragraphs: [
            "One-prompt success requires correct placement, gaze in both directions, blinking, head response, return to rest, reduced-motion behavior and passing host-page tests. Extreme poses must have no exposed holes, doubled pupils or layer inversions. The two permitted automatic retries remain part of the attempt. Any human intervention disqualifies it as unassisted.",
            "Report initial passes and passes after automatic retry separately within the twelve primary agent attempts. Then report human-corrected completions and remaining failures. Compare time on successful pairs alongside time spent on failed attempts.",
          ],
        },
      ],
    },
    {
      number: "12",
      title: "Prototype evidence and discussion",
      paragraphs: [
        "Preliminary functional check. The author reports that a website generated with one prompt in Google Antigravity exhibited the requested character interaction during a manual check. This qualitative observation concerns a demonstration page with navigation and modal controls. The original prompt, generation history and starting site revision are unavailable for comparison. The observation therefore cannot be scored as an unassisted integration under Section 11.4.",
        "Evidence from the implementation. The HTML references separate body, neck, head, eye, iris, lid and blink images. The JavaScript controller applies offsets to the irises and uses a shared breathing transform. The WebGL path projects textured meshes with depth and perspective. If initialization fails, the controller uses layered elements in the Document Object Model (DOM). A monitored image error selects a static portrait. These code paths establish the design of the runtime. They do not reveal how the layers were produced or which path ran during the author’s check.",
      ],
      subsections: [
        {
          number: "12.1",
          title: "Correspondence between the source code and the proposed model",
          paragraphs: [
            "Gaze. The function _computeEyeTarget locates each resting eye in the displayed rig rectangle and subtracts that position from the viewport pointer. For screen distance D and viewport width and height W, H in CSS pixels, its gain is tanh(D/S), with S = max(220, 0.45 min(W, H)). Below 0.001 CSS pixels it returns zero. Otherwise each unit direction component is multiplied by the gain and its own travel limit. The limits are 5.5 source pixels horizontally, 2.2 upward and 4.0 downward.",
            "This component scaling confines the target to two half-ellipses but can change the direction of an oblique displacement. Equations (1)–(5) preserve a local ray after inversion of an affine map. The prototype does not undo the current projected head pose. A single affine inverse would only approximate its perspective projection.",
            "Dynamics. The filter in Eqs. (6)–(7) operates on offsets, with 1/τ equal to 16.5 per second during tracking and 6.2 per second at idle. The frame interval is clamped to 0.001–0.040 s. The prototype applies Eq. (8) separately to yaw and pitch in degrees. Active targets are bounded by ±15° and ±4.5°, respectively, before a breathing offset is added to the rendered pitch. These are configured target limits.",
            "The function _stepSpring updates velocity before position, a semi-implicit Euler step. With stiffness k = ω² and damping c = 2ζω, the configured pairs (k, c) are (56, 13.5) for yaw and (60, 13.8) for pitch. Both satisfy c² < 4k and are underdamped. The critically damped in-plane tilt in Section 9.4 is a proposed setting for comparison.",
          ],
        },
        {
          number: "12.2",
          title: "Interpretation and expected contributions",
          paragraphs: [
            "The demonstration leaves the preparation cost of a new portrait unresolved. A browser can animate a set of prepared layers even when an artist has done most of the work. The proposed comparison addresses this ambiguity by recording where each layer came from, when a person intervened and whether the host page passed its original tests.",
            "Because the WebGL path uses a depth mesh, the demonstration cannot resolve RQ2 for the proposed planar rig. The prototype stops its animation loop when the document is hidden and observes the reduced-motion preference. Pointer exit or inactivity permits randomized idle glances. The proposed test instead specifies a return to a neutral target, repeatable blink timing and a keyboard-accessible pause control. The proposed replay requires these controls. The implementation must also refresh its cached layout after scrolling, since a resize observer alone cannot track every position change. No measured timing, accuracy, task performance or participant outcomes are reported here.",
            "A diagnostic comparison would replace predicted layers with the withheld layered source while keeping the controller fixed. A defect that disappears would implicate asset preparation. A defect that persists warrants checking the pivot definitions, coordinate mapping and rendering order. Such a comparison would help localize errors without attributing every failure to the generator.",
          ],
        },
      ],
    },
    {
      number: "13",
      title: "Limitations and challenges",
      paragraphs: [
        "A single image does not establish the depth of a muzzle or the texture beneath a fringe. The safe motion range may be so small that viewers barely perceive a response. Moving a highlight with the iris can look wrong under fixed lighting. Larger viewpoint changes would require additional views or richer geometry.",
        "An operator who has already prepared the manual rig may recognize an error faster in the agent run. Counterbalancing reduces this bias but cannot remove it. A common controller isolates asset preparation while limiting what a skilled animator might achieve with a custom rig.",
        "Performance may vary with device load, model access and the website framework. Tool availability may restrict the automated baseline to an easier subset. Each comparison should identify the eligibility rules and the exact portraits shared by both workflows.",
      ],
    },
    {
      number: "14",
      title: "Ethics and image rights",
      paragraphs: [
        "The evaluation requires original or appropriately licensed inputs. For each asset, the record should identify the creator, source, permitted modifications and redistribution terms. Proprietary artwork and repository content should enter external services only with authorization.",
        "Figures 1 and 3 adapt a supplied bear portrait. AI-assisted edits changed the framing, background color and gaze. These illustrations are distinct from the character used in the preliminary website demonstration and are not captured test frames.",
        "The controller directs the character’s eyes using pointer coordinates. It requires no camera or measurement of a visitor’s gaze. The proposed replays use synthetic paths. A participant study would collect only consented task measures and remove identifying details from study notes.",
      ],
    },
    {
      number: "15",
      title: "Conclusion and future work",
      paragraphs: [
        "The preliminary example illustrates why the page is a useful unit of evaluation. The source files describe how a prepared character responds to input, while leaving the labor required to prepare that character unresolved. The proposed protocol follows one instruction through asset preparation, motion control and integration so that this labor can be measured.",
        "The next step is a documented replay from the original image and an unchanged site revision. Testing both gaze limits, narrowing the page and submitting the form would expose distinct failure modes. The paired study can then address whether any reduction in preparation time survives the cost of review and repair.",
      ],
    },
  ],
  tables: {
    table1: {
      caption:
        "Table 1. Planned comparison conditions. The preliminary website demonstration is outside these matched conditions.",
      headers: [
        "Condition",
        "What the operator would do",
        "What the comparison can establish",
      ],
      rows: [
        [
          "Static image",
          "Insert the original portrait in the same reserved space with motion disabled.",
          "Page cost and layout stability. Gaze error and animation naturalness do not apply.",
        ],
        [
          "Manual build",
          "Prepare the layers by hand, set pivots, configure the common controller and integrate it.",
          "Human authoring time and visual quality under the same motion policy.",
        ],
        [
          "Available tool",
          "Try a published workflow such as See-through [8] on supported inputs. Log any adapter work.",
          "Layer quality on the eligible subset. Score a full build only if integration is possible.",
        ],
        [
          "Agent build",
          "Provide the flattened image and fixed instruction. Log actions, retries and every human change.",
          "One-prompt completion and the extra labor needed to rescue failed attempts.",
        ],
      ],
    },
    table2: {
      caption:
        "Table 2. Planned outcomes and collection rules. The first three checks use source-image coordinates.",
      headers: ["Outcome", "Collection rule", "Report per portrait"],
      rows: [
        [
          "Decomposition",
          "Compare each visible part with a hand mask. Divide intersection area by union area. Score a missing required mask as zero.",
          "Mean mask overlap and missing parts",
        ],
        [
          "Alignment",
          "Measure landmark drift in the neutral composite and divide by reference face width.",
          "Median and worst drift (%)",
        ],
        [
          "Reconstruction",
          "On withheld sources, measure mean absolute RGB error over revealed pixels with channels in [0, 1]. Inspect seams in every image.",
          "Channel error and visible defects",
        ],
        [
          "Gaze and latency",
          "Pair held targets with Eq. (11) and isolated steps with Eq. (9). Keep invalid samples and misses in a separate log.",
          "Error (%), median and 95th percentile (ms)",
        ],
        [
          "Frame pacing",
          "Count callbacks and intervals over 1.5 display periods. Identify displayed frames separately in a browser trace.",
          "Presented FPS if available, 95th percentile interval and long-frame share",
        ],
        [
          "Human effort",
          "Time active editing and review separately from total elapsed time, including model waits, build steps and repairs.",
          "Person-minutes, elapsed minutes and edits",
        ],
        [
          "Integration",
          "Check the host page, required motion, visual integrity and fallback before and after human correction.",
          "Unassisted, human-corrected or incomplete",
        ],
        [
          "Perception",
          "Randomize matched clips without workflow labels. Rate motion naturalness and distraction separately.",
          "Ordinal response counts and paired preferences",
        ],
      ],
    },
  },
  references: [
    "[1] J. Chen et al., “Bunraku: Turning a Single Illustration into an Editable Live2D Character.” arXiv:2607.27348, preprint, 2026. doi:10.48550/arXiv.2607.27348 [arXiv]",
    "[2] J. Chen et al., “Bunraku: Turning a Single Illustration into an Editable Live2D Character.” Project website, interactive demonstration 03, 2026. [Demo]",
    "[3] H. J. Smith, Q. Zheng, Y. Li, S. Jain, and J. K. Hodgins, “A Method for Animating Children’s Drawings of the Human Figure.” ACM Transactions on Graphics, 42(3), article 32, 2023. doi:10.1145/3592788 [MIT]",
    "[4] Y. Morimoto, A. Makita, T. Semba, and T. Takahashi, “Generating 2.5D Character Animation by Switching the Textures of Rigid Deformation.” International Journal of Asia Digital Art and Design, 23(2), 16–21, 2019. doi:10.20668/adada.23.2_16 [J-STAGE]",
    "[5] S. Lee and C. K. Liu, “Creating a 3D Mesh in A-pose from a Single Image for Character Rigging.” Computer Graphics Forum, 43(8), e15177, 2024. doi:10.1111/cgf.15177 [Wiley]",
    "[6] A. Kirillov et al., “Segment Anything.” Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV), 2023. doi:10.1109/ICCV51070.2023.00371 [arXiv]",
    "[7] R. Suvorov et al., “Resolution-robust Large Mask Inpainting with Fourier Convolutions.” Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV), 2022. doi:10.1109/WACV51458.2022.00323 [arXiv]",
    "[8] J. Lin et al., “See-through: Single-image Layer Decomposition for Anime Characters.” ACM SIGGRAPH 2026 Conference Papers, article 30, 2026. doi:10.1145/3799902.3811209 [arXiv]",
    "[9] C. He, J. Ren, J. Xiang, and X. Shen, “CartoonAlive: Towards Expressive Live2D Modeling from Single Portraits.” Technical report, arXiv:2507.17327, 2025. doi:10.48550/arXiv.2507.17327 [arXiv]",
    "[10] T. Pejsa, B. Mutlu, and M. Gleicher, “Stylized and Performative Gaze for Character Animation.” Computer Graphics Forum, 32(2), 143–152, 2013. doi:10.1111/cgf.12034 [Author copy]",
    "[11] I. Goudé et al., “Real-Time Multi-Map Saliency-Driven Gaze Behavior for Non-Conversational Characters.” IEEE Transactions on Visualization and Computer Graphics, 30(7), 3871–3883, 2024. doi:10.1109/TVCG.2023.3244679 [PubMed]",
    "[12] J. Park, J. Myung, S. Shin, J. Son, and J. Han, “Decomate: Leveraging Generative Models for Co-Creative SVG Animation.” NeurIPS Workshop on Generative and Protective AI for Content Creation, 2025. arXiv:2511.06297. doi:10.48550/arXiv.2511.06297 [arXiv]",
    "[13] T. Qiu and Y. Ma, “AnyAni: An Interactive System with Generative AI for Animation Effect Creation and Code Understanding in Web Development.” arXiv:2506.21962, preprint, 2025. doi:10.48550/arXiv.2506.21962 [arXiv]",
    "[14] J. Yang et al., “SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering.” Advances in Neural Information Processing Systems, vol. 37, 2024. doi:10.52202/079017-1601 [Proceedings]",
    "[15] W3C, “Pointer Events Level 3.” W3C Recommendation, 30 June 2026. [W3C]",
    "[16] WHATWG, “HTML Standard.” §8.12, “Animation frames.” Living Standard. [WHATWG]",
    "[17] W3C, “Media Queries Level 5.” §12.1. W3C Working Draft, 19 February 2026. [W3C]",
    "[18] W3C, “Web Content Accessibility Guidelines (WCAG) 2.2.” Success criteria 2.2.2 and 2.3.3. W3C Recommendation, 12 December 2024. [W3C]",
    "[19] W3C, “Event Timing API.” W3C Working Draft, 13 November 2026. [W3C]",
  ],
  citationPlain:
    "Chaudhary, Aryan (2026). Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces: A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction. figshare. Preprint. https://doi.org/10.6084/m9.figshare.35305939",
  citationBibtex: `@misc{chaudhary2026promptdriven25d,
  author       = {Chaudhary, Aryan},
  title        = {Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces: A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction},
  year         = {2026},
  month        = dec,
  publisher    = {figshare},
  howpublished = {Preprint},
  doi          = {10.6084/m9.figshare.35305939},
  url          = {https://doi.org/10.6084/m9.figshare.35305939}
}`,
} as const;

export function buildScholarlyArticleJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${PAPER.url}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": PAPER.url,
        },
        url: PAPER.url,
        headline: PAPER.title,
        alternativeHeadline: PAPER.shortTitle,
        name: PAPER.title,
        description: PAPER.seoDescription,
        abstract: PAPER.abstract,
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PAPER.author,
          url: SITE_URL,
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: PAPER.affiliation,
          },
        },
        datePublished: PAPER.publishedDateIso,
        inLanguage: PAPER.language,
        isAccessibleForFree: true,
        creativeWorkStatus: PAPER.publicationType,
        genre: PAPER.publicationType,
        keywords: [...PAPER.keywords],
        identifier: {
          "@type": "PropertyValue",
          propertyID: "DOI",
          value: PAPER.doi,
        },
        sameAs: [PAPER.doiUrl, PAPER.figshareRecordUrl],
        publisher: {
          "@type": "Organization",
          name: PAPER.repository,
          url: "https://figshare.com",
        },
        encoding: [
          {
            "@type": "MediaObject",
            contentUrl: PAPER.hostedPdfUrl,
            encodingFormat: "application/pdf",
            name: PAPER.pdfFilename,
          },
          {
            "@type": "MediaObject",
            contentUrl: PAPER.pdfUrl,
            encodingFormat: "application/pdf",
            name: PAPER.pdfFilename,
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAPER.url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: PERSON_NAME,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Research",
            item: `${SITE_URL}${RESEARCH_INDEX_ROUTE}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: PAPER.shortTitle,
            item: PAPER.url,
          },
        ],
      },
    ],
  };
}
