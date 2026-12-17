import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import ffmpeg from "ffmpeg-static";

const root = fileURLToPath(
  new URL("../videos/", import.meta.url)
);

const output = join(root, "_previews");

await mkdir(output, { recursive: true });

const projects = [
  ["HYDRA_video.mp4", "hydra"],
  ["MICROVERSE_video.mp4", "microverse"],
  ["Node-CUT_video.mp4", "nodecut"],
  ["Morse code_video.mp4", "morse"],
  ["swimmingParticle.mp4", "swimmer"]
];

for (const [filename, name] of projects) {

  const input = join(root, filename);
  const video = join(output, `${name}.mp4`);
  const poster = join(output, `${name}.webp`);

  // High-quality WebP thumbnail
  execFileSync(ffmpeg, [
    "-y",
    "-v", "error",
    "-ss", "2",
    "-i", input,
    "-frames:v", "1",
    "-vf", "scale=1280:-2:flags=lanczos",
    "-c:v", "libwebp",
    "-quality", "90",
    poster
  ], { windowsHide: true });

  // Preserve original video quality and duration
  execFileSync(ffmpeg, [
    "-y",
    "-v", "error",
    "-i", input,
    "-map", "0:v:0",
    "-c:v", "copy",
    "-an",
    "-movflags", "+faststart",
    video
  ], { windowsHide: true });

  console.log(`${name} prepared`);
}

console.log("All project previews generated.");