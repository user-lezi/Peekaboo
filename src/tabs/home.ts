import { randomNumber } from "@utils/math";
import { animate } from "animejs";

const SNAPSHOT_LIFESPAN = 5500;
const SNAPSHOTS = ["img/cat.jpg"];
const SPOTS = [
  { className: "p1", tilt: -2.5 },
  { className: "p2", tilt: 2 },
  { className: "p3", tilt: 1.5 },
  { className: "p4", tilt: -2 },
];

function setupSnapshots() {
  const hero = document.querySelector("main");
  if (!hero) return;

  SPOTS.forEach((spot, i) => {
    const frame = document.createElement("figure");
    frame.className = `polaroid ${spot.className}`;
    frame.setAttribute("aria-hidden", "true");

    const photo = document.createElement("img");
    photo.alt = "";
    frame.appendChild(photo);
    hero.prepend(frame);

    let lastSrc: string | null = null;

    const showNext = () => {
      let src: string;
      do {
        src = SNAPSHOTS[Math.floor(Math.random() * SNAPSHOTS.length)]!;
      } while (SNAPSHOTS.length > 1 && src === lastSrc);
      lastSrc = src;
      photo.src = src;

      animate(frame, {
        opacity: [0, 1],
        translateY: [-40, 0],
        scale: [1.06, 1],
        rotate: spot.tilt + randomNumber(-1.5, 1.5),
        duration: 600,
        ease: "outCubic",
        onComplete: () => {
          setTimeout(() => {
            animate(frame, {
              opacity: 0,
              translateY: 30,
              scale: 0.92,
              rotate: spot.tilt,
              duration: 350,
              ease: "inQuad",
              onComplete: () => setTimeout(showNext, 300),
            });
          }, SNAPSHOT_LIFESPAN);
        },
      });
    };

    setTimeout(showNext, i * 1300);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupSnapshots);
} else {
  setupSnapshots();
}
