---
name: voggle-history-shorts
description: Use when the user asks for a history Short, Reel, untold-facts or myth-busting video, or a Voggle-style video. End-to-end 2.5D vertical historical comedy & explainer Shorts/Reels generator (1080x1920, 24 FPS, 60s to 2:15) in English or Hinglish. Pairs Voggle's signature 2.5D photorealistic cartoon-face visual style (era-pure plates, chroma-keyed characters, transparent-PNG cartoon eyes/mouths with dialogue-only lip-sync, overhead parchment tactical maps with 3D red pin drops, bigwiz_pop captions) with Beat-Sheet-First full physical choreography (30-50+ timed beats, 12-20+ unique scene plates/poses, walk-cycles, vehicle drives with dust trails, split-screen forensic proofs, animated stat infographics, beat-synced punch zooms, picture-locked SFX mastered to -13.5 LUFS), a high-retention paradox storytelling engine, and YouTube Shorts upload packaging.
---

# Voggle History Shorts — Complete Production Skill

An end-to-end director and fully choreographed 2.5D video production pipeline for vertical 9:16 (`1080x1920`, `24 FPS`) historical comedy, untold facts, and viral myth-busting Shorts/Reels. Combines:
- **Voggle's 2.5D photorealistic cartoon-face aesthetic** (era-pure plates + transparent-PNG cartoon eyes/mouths + parchment maps)
- **Paradox-driven high-retention storytelling** (in-medias-res hooks, myth-busting flips, mid-video re-hooks)
- **Beat-Sheet-First physical choreography** (30–50+ timed beats, 12–20+ unique generated visuals, continuous character acting, vehicle motion, split-screen proofs, and animated infographics)
- **Broadcast-loud `-13.5 LUFS` mobile audio mastering** (FFmpeg `acompressor` + `loudnorm` + `ebur128` verification)

---

## Default Production Specs

| Parameter | Default |
|---|---|
| **Resolution & FPS** | `1080x1920` (9:16 vertical), `24 FPS` |
| **Target Duration** | 60s (~155 words), 90s (~230 words), or **2:00–2:15 extended Short** (~320–360 words) |
| **Language** | Hinglish or English (match user prompt) |
| **Voiceover** | Script-first ElevenLabs workflow (user uploads MP3) or fallback free TTS (`gTTS`) |
| **Caption Style** | `bigwiz_pop` (bold `#FFE44D` yellow with heavy black outline, spring pop-in). Font: `DejaVuSans-Bold.ttf` for Roman-script English/Hinglish; `NotoSansDevanagari-Bold.ttf` for any Devanagari caption (DejaVu has no Devanagari glyphs and renders empty boxes) |
| **Branding** | Clean full-frame, no channel watermark added (generate assets on a plan that outputs no generator watermark — never crop or paint one out) |
| **Image Generation** | Higgsfield or ElevenLabs image models (Adobe Firefly only if the Adobe connector exposes a generation tool) |
| **Music & SFX** | Licensed sources only: ElevenLabs Music / Sound Effects or a royalty-free library whose licence covers YouTube monetisation |
| **Final Loudness** | `-13.5 LUFS` (±0.5 LU), `-1.0 dBTP` true peak, 48 kHz, H.264 CRF 19 + AAC 192 kbps (`+faststart`) |

---

## Step 1: Guided Setup & Paradox Topic Pitching

When starting without a specific topic, pitch **10 real historical/science story titles across 5 niches**:
1. Ancient absurdities
2. Military blunders
3. Economic chaos
4. Indian history & society twists
5. Hidden science & survival mysteries

Frame every pitch as a **1-line paradox hook** and confirm unspecified settings in one brief message (with smart defaults so the user can reply `"go"`):
- **Language:** Hinglish / English
- **Length:** 60s / 90s / 2:00+
- **Voiceover:** ElevenLabs MP3 (default) or built-in TTS
- **Captions:** `bigwiz_pop` (default), `classic`, or `minimal`

---

## Step 2: Fact-Checking, Paradox Script & ElevenLabs Delivery

Verify every date, number, location, name, and archival claim via web search—specifically checking whether a viral legend has a **real myth-busting twist**. Write a conversational narration script (~140–145 WPM English; ~155–165 WPM Hinglish) following this 5-beat retention arc:

1. **0–12s In-Medias-Res Paradox Hook (Never Open With a Dry Textbook Date):**
   - Drop straight into a counter-intuitive outcome or hidden mystery while withholding the cause for 5–10 seconds.
   - Stack 2–3 rapid tension beats (`Paradox -> Stakes/Scale -> "Sach hai ya viral jhooth?"`).
2. **12–28s Concrete Scene Anchor & Relatable Scale:**
   - Lock in a specific date, place, and vivid human number. Bridge global topics to an Indian connection whenever relevant.
3. **Common Belief vs. Hidden Mechanism / Myth-Busting Flip:**
   - Name what people assumed (`"Tab duniya sochti thi..."`), then flip it with a clear causal chain or forensic visual proof using everyday analogies.
   - Include **2–3 short quoted dialogue lines** for dialogue-only lip-sync and an **overhead parchment tactical map with a 3D red pin drop**.
4. **Mid-Video Retention Re-Hooks (Every 20–30s):**
   - Reset curiosity before every twist (`"Par rukiye! Ab aata hai sabse bada twist..."`, `"Aur maidaan mein kya hua?"`).
5. **Worst-Case Escalation + Sticky 1-Line Reframe + Comment Trigger:**
   - Escalate to the peak verified fact/consequence, then land on a **dedicated closing scene** with a memorable 1-line reframe and a low-friction comment/share question.

### Script-First ElevenLabs Output Format
Deliver:
- **Clean Copy-Paste Script** (Devanagari/Hinglish or English with natural punctuation—no stage directions inside the copy block).
- **Recommended ElevenLabs Settings:** Multilingual v2/v3, Stability `45–50%`, Similarity `75%`, Style `20–30%`, Speed `1.04–1.08x`, plus a 1-line delivery cue for quoted dialogue lines.

Wait for the user's uploaded MP3 before proceeding to asset generation and rendering.

---

## Step 3: Audio Analysis & Beat-Sheet-First Choreography Plan

Once the voiceover MP3 is received, analyze it before generating a single image:

1. **Audio Probe:**
   - Measure exact duration and original integrated loudness (`ebur128`).
   - Extract speech bursts / word timestamps (`pydub.silence.detect_nonsilent` or Whisper forced alignment) and compute a **24 FPS RMS energy envelope** for dialogue lip-sync and peak-impact shakes.
2. **Mandatory Beat-Sheet-First Choreography Plan (30–50+ Timed Beats):**
   - Break the entire voiceover into **30–50+ timed visual beats** (~1 beat every `1.5–2.2 seconds`).
   - For **every single beat**, specify:
     - Exact timestamp window (`t_start` – `t_end`)
     - Background plate & camera framing (wide, medium, tight reaction, overhead map, forensic desk, closing plate)
     - Physical character/vehicle choreography (walk-in, lean/scan, shove/exit, drive with dust trail, reaction cutaway)
     - Graphic overlay (split-screen proof, animated percentage bar, crimson/gold badge, red marker circle, tilted ink stamp)
     - Picture-locked SFX cue

> **Rule:** Never leave any multi-second stretch static or un-choreographed.

---

## Step 4: High-Visual-Density Asset Generation (12–20+ Unique Visuals)

Avoid recycling 5–6 static plates across a 60–90s video. Generate a rich, dedicated visual library matched to the Beat Sheet:

1. **10–14+ Distinct 9:16 Era-Pure Background Plates:**
   - Strictly match the story's historical era.
   - Always include: `NO modern buildings, NO power lines, NO people, NO text, empty background plate`.
   - Cover: establishing exterior, interior/action angles, close-up/reaction backdrops, forensic/archive desk or mechanism plates, an **overhead weathered parchment tactical map** (`NO text, NO letters, NO arrows, NO pins`), and a **dedicated closing scene plate**.
2. **6–10+ Character, Vehicle & Prop Cutouts:**
   - Full-body period characters (2–3 expressive poses for the lead + supporting characters).
   - Moving hero vehicles, animals, and dedicated props for every visual analogy, forensic clue, or quoted object.
   - **Preferred:** generate directly on a transparent background with a model that supports it (e.g. ElevenLabs `bytedance-seedream-5.5`), or generate on a plain background and cut out with a background-removal tool (Adobe `image_remove_background`, Canva `remove-background`, or ElevenLabs `birefnet-v2-bg-removal`). These give cleaner hair and edge alpha than keying.
   - **Fallback:** prompt on a flat uniform `#00FF00` chroma-key green screen: `NO shadow on floor, NO green clothing, NO text`, then key as in Step 5.
3. **Use a generation plan whose output carries no visible watermark.** If a generator stamps a watermark, switch plan or tool — do not crop, mask, or paint it out.

---

## Step 5: Clean Chroma-Keying & 3x Face Landmark Verification

Skip keying for cutouts that were generated transparent or background-removed in Step 4; still check their alpha edges.

1. **Chroma-Keying (OpenCV + NumPy; `pip install opencv-python-headless numpy`):**
   - HSV green detection (OpenCV hue scale 0–179): `H: 38 to 86`, `S >= 65`, `V >= 60`, with green dominance `G - max(R, B) > 28`.
   - Green despill: `spill = max(0, G - max(R, B))`, then `g_clean = G - 0.92 * spill`.
   - Edge cleanup: `1px` erode + `3x3` Gaussian alpha feathering (preserve soft alpha for semi-transparent smoke/steam/dust props).
   - **Never** run `binary_fill_holes` on looped arms/hips or spoked wheels.
2. **Background Plate Fit:**
   - Scale and centre-crop every plate to exactly `1080x1920`; never stretch.
3. **3x Zoomed Face Landmark Grid (`face_grid_3x.jpg`):**
   - Render a `3x` zoomed coordinate grid over every character cutout's head and visually inspect it to lock exact `±1px` `(left_eye, right_eye, mouth, r)` coordinates before rendering.

---

## Step 6: Full Physical Choreography, Cartoon Faces & Compositing

### 1. Continuous Physical Acting & Scene Choreography
- **Character Acting:** Walk-cycle vertical bobbing entries, leaning/scanning up-and-down, physical shoves/exits off-screen, smug golden sparkles, panicked jaw-drop shivers, and tight reaction cutaways.
- **Moving Vehicles & Props:** Drive vehicles/objects across scenes with subtle wheel bounce, procedural dust trails, raining coins/sparks, animated sweeping/impact motions, and 3-plane blurred foreground parallax.
- **Forensic Proofs & Data Infographics:**
  - **Split-Screen Comparisons:** Top-vs-bottom or side-by-side visual proofs with a golden divider and crisp labels (e.g., `PHOTO: LEFT-HAND DRIVE` vs. `INDIA & UK: RIGHT-HAND DRIVE`).
  - **Animated Stat/Percentage Bars:** Multi-block animated progress/ratio cards (e.g., 5-block `20%` fleet bar).
  - **Callouts & Stamps:** Compact crimson/gold callout badges, red marker circles, and tilted ink stamps (`FAKE!`, `MYTH!`, `ROYAL RETURN!`) animated with **spring-overshoot pop-ins** (`scale: 0 -> 1.14 -> 1.00` over `0.22s`).
- **Hyper-Kinetic Pacing:** Cut every `1.2–2.4s` and fire **elastic camera punch-zooms** (`1.00 -> 1.065 -> 1.00` over `0.28s`) on stressed words and beats.

### 2. Lighting & Transparent Cartoon Faces
- Color-tint foreground cutouts to match each plate's warm, cool, firelit, or candlelit ambiance.
- Composite transparent-PNG hand-drawn cartoon eyes and mouths directly over character faces with **zero flat skin-colored boxes or oval sticker patches** (`neutral`, `smug`, `laugh`, `panic`, `angry`, `deadpan`).
- **Dialogue-Only Lip-Sync:** Drive RMS-reactive talking mouths strictly during that character's actual quoted dialogue timestamps—keep `speaking=False` during all narration and never lip-sync animals.

### 3. Final Polish & Captions
- Peak-impact micro-shake (`3–7px` max) on shouts, stamps, or collisions.
- 2-frame horizontal whip-pan motion blur on major scene cuts.
- Render cinematic edge vignette **before** captions, then composite razor-sharp single-word `bigwiz_pop` captions last in the lower-third safe zone (yellow `#FFE44D`, thick black stroke; `DejaVuSans-Bold.ttf` for Roman script, `NotoSansDevanagari-Bold.ttf` for Devanagari — install with `apt-get install -y fonts-noto-core` if missing, and confirm `fc-list | grep -i devanagari` returns a font).

---

## Step 7: Broadcast-Loud `-13.5 LUFS` Audio Mastering & 6-Frame QA

Raw ElevenLabs MP3s average `-21` to `-24 LUFS` (far too quiet on mobile phones). Always run a two-stage broadcast master:

`loudnorm` outputs 192 kHz audio unless told otherwise, so every command below ends with `-ar 48000`. A single `loudnorm` pass often lands off target, so the final master uses the two-pass method.

1. **VO Pre-Master:**
   ```bash
   ffmpeg -i voiceover.mp3 -af "highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=5:release=60:makeup=4dB,loudnorm=I=-14.0:TP=-1.5:LRA=7" -ar 48000 vo_premaster.wav
   ```
2. **3-Stem Mix (no normalisation yet):**
   - Combine pre-mastered VO (`volume=1.05`), dynamic ~118–120 BPM licensed underscore (`volume=0.17`), and picture-locked licensed diegetic/UI SFX (`volume=0.58`). `amix ... normalize=0` needs a recent FFmpeg (tested on 6.1).
   ```bash
   ffmpeg -i vo_premaster.wav -i underscore.wav -i sfx_track.wav \
     -filter_complex "[0:a]volume=1.05[vo];[1:a]volume=0.17[bgm];[2:a]volume=0.58[sfx];[vo][bgm][sfx]amix=inputs=3:duration=first:normalize=0" \
     -ar 48000 mixed_raw.wav
   ```
3. **Two-Pass Final Loudness (`-13.5 LUFS`):**
   - Pass 1 — measure, and read `input_i`, `input_tp`, `input_lra`, `input_thresh` and `target_offset` from the JSON printed at the end:
   ```bash
   ffmpeg -i mixed_raw.wav -af "loudnorm=I=-13.5:TP=-1.0:LRA=7:print_format=json" -f null -
   ```
   - Pass 2 — apply with those measured values:
   ```bash
   ffmpeg -i mixed_raw.wav -af "loudnorm=I=-13.5:TP=-1.0:LRA=7:measured_I=<input_i>:measured_TP=<input_tp>:measured_LRA=<input_lra>:measured_thresh=<input_thresh>:offset=<target_offset>:linear=true" \
     -ar 48000 mixed_loud.wav
   ```
4. **Mandatory `ebur128` Verification:**
   ```bash
   ffmpeg -i mixed_loud.wav -af ebur128=peak=true -f null -
   ```
   Confirm integrated loudness is **`-13.5 LUFS` (±0.5 LU)** and true peak is at or below **`-1.0 dBTP`**. If it is off target, rerun pass 1 on `mixed_raw.wav` rather than normalising the already-normalised file again.
5. **Final Encode & 6-Frame Visual QA:**
   - Encode to `libx264` (`yuv420p`, `-crf 19`, `-movflags +faststart`) + AAC `192k`.
   - Render a **6-frame sampled QA contact sheet** spanning the hook, dialogue, choreography peak, forensic proof, infographic, and closing scene. Visually inspect it for zero text/badge/caption overlap, zero green spill, and exact eye/mouth alignment before delivering the MP4.

---

## Step 8: YouTube Shorts Packaging & Publishing

Once the video passes QA, deliver:
- **Title (< 70 chars):** Paradox/curiosity hook without spoiling the final twist + 1–2 punchy emojis + `#shorts`.
- **Description:** 2–3 line hook + real-fact summary + channel subscribe CTA + 5–7 focused hashtags.
- **9:16 Thumbnail Prompt:** High-contrast Voggle 2.5D collage matching the video's characters and twist, with a bold 2–3 word top headline and zero clutter.
- **AI Disclosure Reminder:** Tell the user to turn on YouTube's "Altered or synthetic content" setting when uploading. The videos show photorealistic AI-generated scenes of real historical events and people, which YouTube requires creators to label. Add the same note for Instagram's AI label on Reels.

---

## Critical Gotchas Checklist

- **Quiet mobile audio:** Never skip VO pre-mastering + two-pass final `loudnorm=I=-13.5:TP=-1.0:LRA=7` + `ebur128` check.
- **192 kHz output:** Always add `-ar 48000` after any `loudnorm` step.
- **Devanagari tofu boxes:** Never render Devanagari captions with DejaVu; use Noto Sans Devanagari.
- **Watermarks:** Never crop, mask, or paint out a generator's watermark; use a plan or tool that outputs clean images.
- **Unlicensed audio:** Never use trending or copyrighted music; underscore and SFX must come from a licensed source.
- **Missing AI label:** Always remind the user to set YouTube's altered/synthetic content disclosure on upload.
- **Static or under-choreographed holds:** Always build the 30–50+ beat choreography sheet first and generate 12–20+ unique plates/poses/proofs.
- **Arm-hip green loops & spoked wheels:** Never run `binary_fill_holes` on characters or spoked/coiled props.
- **Narrator lip-sync leak:** Keep `speaking=False` during narrator lines; enable `speaking=True` only on exact quoted dialogue timestamps.
- **Caption/UI collisions:** Keep badges/infographics in the upper-mid safe zone and `bigwiz_pop` captions in the lower-third safe zone, verified on the 6-frame QA sheet.
- **Recycled closing scene:** Always reserve a dedicated closing background plate for the final reframe/punchline.
