#!/usr/bin/env node
/**
 * Brand image generation via Nano Banana Pro (Gemini 3 Pro Image) for the SRQ Public Adjusters demo.
 *   node scripts/generate-images.mjs            # generate missing
 *   node scripts/generate-images.mjs --force
 *   node scripts/generate-images.mjs --only=hero
 */
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.join(__dirname, "..", "public", "img", "generated");

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is not set. Add to ~/.zshrc: export GEMINI_API_KEY=AIza...");
  process.exit(1);
}
const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const ONLY = args.find((a) => a.startsWith("--only="))?.split("=")[1];
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const BRAND = [
  "Photorealistic, editorial documentary photography for SRQ Public Adjusters, a licensed public insurance adjusting firm based in Sarasota, Florida, USA. Public adjusters work FOR the property owner — they inspect, document and estimate storm, water, fire and roof damage and negotiate insurance claims.",
  "Setting: Florida — Gulf Coast residential and commercial properties, light-coloured stucco homes with tile or shingle roofs, palm trees, bright sub-tropical daylight, occasional storm aftermath. Confident, professional, reassuring and premium in tone.",
  "Wardrobe cue: the adjuster is a calm, competent professional in a clean navy polo or light button-down shirt, sometimes with a tablet, clipboard, measuring tape or moisture meter, occasionally a safety vest or hard hat when on a roof. Diverse, real, trustworthy faces.",
  "Light: warm, clear Florida daylight, blue sky, golden-hour warmth on stucco; clean and optimistic, never bleak.",
  "Composition: documentary but polished, magazine quality, generous negative space, realistic, full-frame camera 35mm or 50mm, natural depth of field.",
  "Strict: absolutely no text, no logos, no watermarks, no brand names, no readable signage. Realistic correct human anatomy and hands.",
].join(" ");

const IMAGES = [
  { name: "hero", ar: "16:9", prompt: "Wide cinematic landscape. A confident professional public adjuster in a clean navy polo stands on the driveway of an attractive Florida stucco home, holding a tablet, looking up and gesturing toward the tile roof which has visible storm and hurricane damage (missing and lifted tiles, a tarp on one section). Warm late-afternoon Gulf Coast light, palm trees, blue sky with a few dramatic post-storm clouds. Shot slightly low and to the side, sense of authority and reassurance. Keep generous clear sky and open space in the upper-left third for a text overlay." },
  { name: "inspection", ar: "4:5", prompt: "Vertical portrait. Close documentary shot of a public adjuster's hands holding a tablet and a moisture meter against a water-stained interior wall and ceiling, taking notes, measuring damage. Soft natural window light, shallow depth of field, professional and meticulous mood." },
  { name: "roof", ar: "4:3", prompt: "A public adjuster in a safety vest and hard hat kneeling on a damaged Florida tile roof, inspecting cracked and missing tiles after a hurricane, blue sky behind, taking a photo with a tablet. Bright clear daylight, sense of thoroughness and expertise." },
  { name: "advisor", ar: "4:5", prompt: "Warm professional portrait of a friendly, experienced male public adjuster in his 40s wearing a clean navy polo, arms relaxed, standing in front of a softly blurred Florida home exterior, confident reassuring half-smile, looking at camera. Golden-hour light, premium editorial headshot style." },
  { name: "handshake", ar: "16:9", prompt: "A relieved Florida homeowner couple shaking hands with a public adjuster on the porch of their repaired home, genuine warmth and gratitude, documents in hand. Warm Gulf Coast daylight, optimistic and human, magazine quality, soft background." },
  { name: "coast", ar: "21:9", prompt: "Wide aerial-style panorama of a Florida Gulf Coast residential neighbourhood with stucco homes, tile roofs, palm trees and a sliver of turquoise coastline in the distance, warm golden daylight, calm and premium. No people, no text." },
];

await fs.promises.mkdir(OUTPUT_DIR, { recursive: true });
const targets = IMAGES.filter((i) => !ONLY || i.name === ONLY);

for (const img of targets) {
  const out = path.join(OUTPUT_DIR, `${img.name}.png`);
  if (!FORCE && fs.existsSync(out)) { console.log(`skip ${img.name} (exists)`); continue; }
  console.log(`generating ${img.name} (${img.ar})...`);
  try {
    const res = await ai.models.generateContent({
      model: "gemini-3-pro-image-preview",
      contents: `${BRAND}\n\nASPECT RATIO: ${img.ar}.\n\nSHOT: ${img.prompt}`,
      config: { responseModalities: ["Image"] },
    });
    const parts = res.candidates?.[0]?.content?.parts || [];
    const imgPart = parts.find((p) => p.inlineData);
    if (!imgPart) { console.error(`  no image returned for ${img.name}`); continue; }
    fs.writeFileSync(out, Buffer.from(imgPart.inlineData.data, "base64"));
    console.log(`  wrote ${out}`);
  } catch (e) {
    console.error(`  error on ${img.name}:`, e.message);
  }
}
console.log("done.");
