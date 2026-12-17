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

// Project videos
const projects = [
  ["HYDRA_video.mp4", "hydra"],
  ["MICROVERSE_video.mp4", "microverse"],
  ["Node-CUT_video.mp4", "nodecut"],
  ["Morse code_video.mp4", "morse"],
  ["swimmingParticle.mp4", "swimmer"]
];

// Quality settings
const width = 1280;
const quality = 21;
const duration = 10;
const start = 0;

for (const [filename, name] of projects) {

  const input = join(root, filename);

  const video = join(output, `${name}.mp4`);
  const poster = join(output, `${name}.webp`);

  const scale = `scale=${width}:-2:flags=lanczos`;

  const filter = name === "microverse"
    ? `fps=25,${scale}`
    : scale;

  // Generate WebP poster
  execFileSync(ffmpeg, [
    "-y",
    "-v", "error",
    "-ss", "2",
    "-i", input,
    "-frames:v", "1",
    "-vf", scale,
    "-c:v", "libwebp",
    "-quality", "84",
    poster
  ], { windowsHide: true });

  // Generate optimised video
  execFileSync(ffmpeg, [
    "-y",
    "-v", "error",
    "-ss", String(start),
    "-i", input,
    "-t", String(duration),
    "-an",
    "-vf", filter,
    "-c:v", "libx264",
    "-preset", "slow",
    "-crf", String(quality),
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    video
  ], { windowsHide: true });

  console.log(`${name} prepared`);
}

console.log("All project previews generated.");