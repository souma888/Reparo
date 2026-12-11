# Reparo — Project Plan

Status: Proposed direction for the next implementation cycle.
Updated: 11 December 2026.

## 1. The product we are building

Reparo is an AI-assisted repair guide for home appliances.

A user shows an appliance through photos, an uploaded video, or the website's camera, describes what is wrong, and receives a guided path to understand and, where appropriate, fix the problem. The experience continues as the user answers questions, shares another view, and reports whether each step worked.

The central promise is: **Show the problem. Understand it. Work through a repair, one step at a time.**

Success means helping the user resolve a supported problem or giving them a useful, evidence-based explanation of why professional service is needed. Recognition alone is not the finished product, and the app must not promise that a photo can establish a fault or that every fault can be repaired at home.

This document sets the new product priorities. Existing roadmap documents describe previous work; they should not drive the next implementation cycle where they conflict with this plan. Planned capabilities below are not claims that they already exist.

## 2. What is wrong with the current direction

The application has grown into an appliance-care workspace with reminders, receipts, warranty details, manuals, account sync, cost tools, and a polished landing page. These can support repair, but they currently take too much attention away from the core job.

The current repair experience is fragmented: camera identification hands off to a separate symptom form, which produces guidance and a small fixed guide selector. It does not yet provide a sustained, evidence-driven repair conversation.

Repository baseline:

| Capability | Current state | Required change |
|---|---|---|
| Photo upload and mobile capture | Available, including consent and resizing | Support several complementary views in one session |
| In-site camera | Available; live analysis sends spaced snapshots | Make targeted captures part of the ongoing repair session |
| Uploaded video | Not implemented | Preview a short clip locally and select timestamped frames |
| Appliance identification | Available; user confirms category/model | Retain confirmation and carry it through every step |
| Symptom analysis | AI observations, possible explanations and follow-ups | Turn these into a coherent investigation with explicit next actions |
| Interactive fixes | Three fixed owner-level guides | Expand reviewed coverage and select guides from confirmed evidence |
| Follow-up evidence | Some follow-up text exists | Accept new photos/clip frames and update the same session |
| Outcome tracking | Cases can be saved and marked resolved | Ask whether the specific step worked; support unresolved and stopped outcomes |
| Accounts and care dashboard | Available | Optional support features, never prerequisites for repair |

## 3. The primary user journey

1. **Start a repair.** The home page immediately offers Add photos, Add a video, and Open camera, alongside a short problem description. Provide manual entry when media is unavailable.
2. **Review the evidence.** Show local previews; let the user remove images, select video frames, and review what will be sent before consenting to AI analysis.
3. **Confirm the appliance.** Suggest the category, brand/model when readable, and visible error codes. Let the user correct them. Do not invent unreadable model details.
4. **Clarify the problem.** Ask a small number of questions based on the evidence: what happened, when it started, what is already visible, and any warning signs. Do not ask for an exhaustive form up front.
5. **Explain the likely issue.** Separate what was observed from possible explanations and what remains unknown. Ask for one useful additional view when evidence is insufficient.
6. **Begin a matching guide.** Explain the selected task, why it matches, required tools if any, model compatibility, and relevant prerequisites. Give the user a chance to confirm that the described condition is actually present.
7. **Guide one step at a time.** Show one clear action and what result to look for. Offer Done, Still not working, I see something different, Add a photo, and Stop. Keep previous steps available.
8. **Adapt to the result.** Move to the next approved branch, request clarification, choose a different supported path, or stop. A failed step must not create an endless loop of the same advice.
9. **Close the session.** Ask whether the problem is resolved. Offer an optional text summary and local save. If unresolved, provide the appliance details, evidence summary, attempted steps, and remaining uncertainty for a technician.

Example: a user adds a refrigerator photo and a short clip of the door failing to close. Reparo confirms the appliance and asks whether an obstruction is already visible. If a package blocks the door and the supported guide applies, it walks through repositioning it and asks whether the door now closes normally. If the cause is unclear, it asks for another view rather than inventing a hinge or seal repair.

## 4. Product scope and priorities

### P0 — A complete repair session

- One persistent session containing appliance details, symptoms, selected evidence, follow-up answers, current guide step, and outcome.
- Photos, manual description, and targeted in-site camera capture.
- Short uploaded video support using selected frames, with explicit disclosure of what is analyzed.
- AI-assisted identification, observations, likely explanations, and targeted follow-up questions.
- Reviewed, source-backed repair paths with condition matching and branching outcomes.
- Follow-up photos and observations attached to the same session.
- Clear unknown, unsupported, unavailable, stopped, unresolved, and resolved states.
- No account required to begin or complete a repair.

### P1 — Make the core useful for more people

- Broader reviewed symptom coverage for the first supported appliance categories.
- Exact-model manual lookup/import inside the repair flow, with source/page references.
- Save/resume a text session locally with explicit permission.
- A compact repair history and technician handoff.
- Better mobile capture guidance, keyboard access, and fixed-copy translation.

### P2 — Supporting features

- Optional account sync, saved appliance profiles, recurring-problem history, and relevant cost comparison.
- Preserve existing working features, but keep them behind secondary navigation.
- Revisit reminders, receipts and warranties only after repair-session usability and coverage improve.

Not part of the initial release: a technician marketplace, parts checkout, a general-purpose maintenance dashboard expansion, continuous video streaming to AI, automatic background uploads, or autonomous control of appliances.

## 5. Media design

### Photos

Accept an overview, a display/error code, and a relevant exterior detail. Proposed starting limit: four selected images per analysis, with browser resizing and a server-enforced total payload cap. Tune the cap against the actual hosting/provider limits before implementation. Retain the original locally only for the active session unless the user explicitly chooses otherwise.

### Uploaded video

Proposed starting limits: a 30-second clip and a 25 MB local file. These are product targets, not current platform guarantees.

- Preview and seek through the clip in the browser.
- Extract up to six timestamped frames locally; let the user review or replace them.
- Send only the selected, compressed frames and the user's description to the server.
- Label this as **video frame analysis**. It cannot reliably interpret motion between frames or sound, and it must not claim to have watched or listened to the entire clip.
- Reject unsupported formats with an actionable explanation and offer photos instead.
- Handle rotation, cancellation, decode errors and low-memory devices. Release video resources/object URLs when removed or on session exit.
- Do not upload the original clip or add cloud video storage in this release.

Native video/audio model input is a later option only after separately verifying free availability, request limits, retention terms and safe failure behavior. Sound-related symptoms initially require a written description; browser dictation is not appliance-sound analysis.

### In-site camera

Keep the existing camera capability, but let the guide request a specific view and add that capture to the current session. Camera starts only through an explicit user action, stops on exit/backgrounding, and never implies continuous AI observation. Any repeated analysis needs a visible state, consent, a stop control and a bounded budget.

## 6. Repair intelligence and safety boundaries

Use AI for evidence interpretation and question selection. Use reviewed guide definitions for actionable repair procedures; do not let a model generate unrestricted disassembly instructions.

Each guide needs an appliance category, supported symptom/confirmed condition, model applicability, source reference, prerequisites, steps, expected observations, allowed branches, and stop/escalation conditions. A generic manufacturer link does not prove compatibility with a different model.

Start with washer, refrigerator and fan issues already represented in the code. Complete and review those paths before expanding all nine categories. Support for recognizing a category must be distinguished from having a repair guide for it.

Prioritize ordinary settings and visible external obstructions first. Additional cleaning or maintenance tasks require manufacturer-supported instructions and review before inclusion. Internal electrical work, gas, refrigerant, microwave internals, live testing and bypassing protections remain professional-service paths.

Check hazards at intake and after every new message, frame, or reported outcome. A later warning sign overrides an earlier benign result. Uncertain identity, contradictory evidence, or missing prerequisites should trigger clarification or escalation. Show uncertainty in plain language rather than fabricated confidence percentages.

## 7. Interface direction

The repair experience becomes the main product surface. Keep the navy/mint theme and accessible motion, but prioritize useful repair content over long promotional sections.

- `/`: concise introduction plus immediate repair entry; explain accepted media and limits.
- `/scan`: the full repair session, evolving from evidence intake to guided steps. Avoid restarting in a separate wizard after identification.
- `/app`: optional saved repairs and appliance details; care-management tools remain secondary.

Desktop: evidence/device context beside the current question or repair step. Mobile: a single-column flow with an expandable evidence tray and reachable primary action. Keep Stop and Back clear. Do not hide necessary instructions inside decorative animation or chat bubbles.

A repair session should feel like a practical guided tool. It may use conversational questions, but it should always show the current task, evidence, progress, and available next actions.

## 8. Technical plan

Retain React/Vite, TypeScript, the current same-origin Vercel API, the direct AI integration and optional Neon services. No framework rewrite is needed.

1. Introduce a shared `RepairSession` model and reducer/state machine: intake → confirmation → clarification → assessment → guided repair → outcome, with explicit stopped and unavailable states.
2. Extract reusable photo/camera controls from `CameraWorkbench`. Add a browser-only clip preview/frame-selection module.
3. Extend the vision request from one photo to a bounded evidence collection with IDs, source type and optional timestamps. Enforce count, format, decoded size and total payload limits on the server.
4. Carry session evidence and confirmed appliance details into analysis. Attach observations/citations to evidence IDs where possible. Revalidate all model output before displaying actionable results.
5. Extend `shared/repair-guides.ts` into a versioned branching guide schema. The server selects eligible guide IDs; the client renders only known, validated steps.
6. Integrate the existing guide components into the session instead of maintaining separate camera and form state. Preserve hazard checks, cancellation and consent at each boundary.
7. Reuse local case storage for optional text session summaries. Keep raw media and ephemeral preview URLs out of text backups and cloud sync.
8. Keep old saved cases readable. Add versioning/migration for new session records and regression tests for existing sync/export behavior.

Do not remove existing features or saved data just to simplify the home page.

## 9. Free-resource constraints

The earlier zero-spend requirement remains a product constraint. Reuse the existing deployment and direct provider setup; do not introduce paid video processing, object storage, vector services or a paid fallback provider.

- Process video locally and upload selected frames only.
- Reuse already reviewed evidence; avoid repeated identification calls on unchanged inputs.
- Make the existing guide/vision budgets visible to the user and reconcile them into a coherent session allowance. Do not silently multiply requests for each frame.
- Retain server-side quota enforcement; client counters alone are insufficient.
- Before shipping, verify current model availability, free eligibility, provider retention terms and platform request/runtime limits against official documentation. This plan does not guarantee unlimited free inference or permanent free-tier availability.
- When quota or AI availability fails, offer manual selection and supported local guides. Never present that fallback as successful visual analysis.
- Existing accounts remain optional. An interruption in sync must not block a local repair session.

## 10. Delivery sequence and completion gates

### Phase 1 — Refocus the experience

Build the session model, simplify entry/navigation, combine camera identification and troubleshooting, and carry evidence/details across steps.

**Done when:** a user can start without an account, confirm the appliance, answer questions, complete an existing supported guide, and reach an outcome without restarting or re-entering details.

### Phase 2 — Add useful media support

Implement multi-photo evidence, short-clip preview, timestamped frame selection, shared payload validation and follow-up captures.

**Done when:** a phone user can add a clip, preview exactly which frames will be analyzed, remove private frames, submit with consent and continue the same session. Unsupported files, oversize payloads and quota failures have usable alternatives.

### Phase 3 — Deliver meaningful repair coverage

Expand reviewed guides for the initial categories; connect confirmed observations to eligible guide branches, expected results and escalation.

**Done when:** each published guide has a checked source and applicability statement, a tested successful route, an unsuccessful route and an immediate stop route. Do not use category counts as a substitute for supported repair coverage.

### Phase 4 — Validate with real tasks

Test on physical phones and representative appliance examples, improve questions and capture instructions, then release the focused product. Add optional save/resume and handoff polish after the core journey works.

**Done when:** observed user sessions demonstrate that people can understand the next step, supply useful evidence and report the result. Document unresolved coverage and hardware limitations rather than declaring universal repair accuracy.

## 11. Verification and release checklist

- Complete a supported repair from photo intake through resolution.
- Complete a clip-frame session and a targeted camera follow-up on physical mobile hardware.
- Correct a mistaken appliance/model suggestion without losing evidence or answers.
- Handle blurry images, unreadable labels, multiple appliances and unsupported devices honestly.
- Stop on a hazard introduced in a later message or frame; ensure no stale repair step remains actionable.
- Verify that refusal, cancellation, permission denial and AI failure do not trigger uploads or automatic retries.
- Confirm no media request happens before consent and no raw photo/video enters saved cases, logs, backups or sync.
- Exercise payload limits, server quotas, invalid responses, interrupted requests, browser refresh and old-record migration.
- Check light/dark contrast, keyboard/focus behavior, reduced motion and mobile overflow.
- Run the existing API/safety/UI tests and production build, then verify the deployed entry-to-outcome flow.

Measure repair-session completion, confirmed resolution by supported condition, unresolved/escalated outcomes, number of follow-up requests, AI calls per session, and time to a useful next step. Initially use consented test sessions and anonymous aggregate counts; do not add third-party tracking or retain user media to collect these metrics.

## 12. Immediate next implementation task

**Build Phase 1 first: one continuous repair session using existing photo/camera inputs and the three existing guides.**

Do not spend the next cycle adding more dashboard features or redesigning the colour scheme again. Once the unified session works end to end, add clip-frame input, then grow reviewed repair coverage. That order turns the current prototype into the appliance repair assistant originally intended.


## Implementation progress — first slice

Delivered: the `/scan` guide now runs inline beside a live appliance/evidence/description summary. Photo and description carry into manual confirmation as well as the AI identification handoff. The intake stays mounted while the guide is active; ending the guide returns to the original evidence. Manual photo input does not assume an identified appliance. The landing message now focuses on appliance repair.

Verified: 81 tests, including a full manual-entry session through safety and local results, and a no-network photo/description handoff regression. Browser review exercised a sample-photo session and checked mobile overflow. Physical camera hardware and live AI inference were not re-tested in this slice.

Still pending in Phase 1: a dedicated versioned session state model, preserving all guide answers across end/restart, and richer outcome/evidence updates. Video frame input and expanded reviewed repair coverage remain subsequent phases. Current progress does not make those features available.
