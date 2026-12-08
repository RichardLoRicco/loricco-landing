"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PhoneScene, PhoneSpec } from "./three/phoneScene";

type Shot = { src: string; alt: string };

const DEG = Math.PI / 180;

/*
  The fan, left to right. `tilt` is the CSS pose; roll, yaw and setback are the
  same phone's pose in the 3D scene (see PhoneSpec).
*/
const FAN = [
  {
    shot: 1,
    wrap: "relative z-0 -mr-[9%] w-[31%] origin-bottom-right translate-y-[16px] -rotate-[6deg]",
    roll: 6 * DEG,
    yaw: 0.3,
    setback: 0.3,
  },
  { shot: 0, wrap: "relative z-10 w-[38%]", roll: 0, yaw: 0, setback: 0 },
  {
    shot: 2,
    wrap: "relative z-0 -ml-[9%] w-[31%] origin-bottom-left translate-y-[16px] rotate-[6deg]",
    roll: -6 * DEG,
    yaw: -0.3,
    setback: 0.3,
  },
] as const;

/*
  The featured app's screenshots as a fan of three phones.

  Server render, no-JS, touch devices and reduced motion all get the CSS phones
  below, which is what the page shipped before. On a desktop pointer the same
  fan is redrawn in WebGL once it nears the viewport and the CSS phones fade
  out, staying in the DOM for their alt text and to hold the layout.
*/
export default function FeaturedPhones({
  shots,
  label,
  bezel,
}: {
  shots: Shot[];
  label: string;
  bezel: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const stageEl = stage.current;
    const canvasEl = canvas.current;
    if (!stageEl || !canvasEl) return;
    // The 3D only earns its download where a pointer can move it.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const panel = stageEl.closest<HTMLElement>(".featured-panel") ?? stageEl;
    let scene: PhoneScene | undefined;
    let cancelled = false;

    const start = async () => {
      try {
        const { createPhoneScene } = await import("./three/phoneScene");
        if (cancelled) return;
        const phones: PhoneSpec[] = [];
        stageEl.querySelectorAll<HTMLElement>("[data-phone]").forEach((el, i) => {
          const img = el.querySelector("img");
          if (img) phones.push({ el, img, ...FAN[i] });
        });
        const made = await createPhoneScene({
          canvas: canvasEl,
          phones,
          bezel,
          onContextLost: () => setLive(false),
        });
        if (cancelled) return made.dispose();
        scene = made;
        setLive(true);
      } catch {
        // No WebGL, or a screenshot failed: the CSS phones stay.
      }
    };

    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          near.disconnect();
          start();
        }
      },
      { rootMargin: "300px" },
    );
    near.observe(stageEl);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = panel.getBoundingClientRect();
      scene?.setPointer(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      );
    };
    const onLeave = () => scene?.setPointer(0, 0);
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerleave", onLeave);

    const resized = new ResizeObserver(() => scene?.resize());
    resized.observe(stageEl);

    return () => {
      cancelled = true;
      near.disconnect();
      resized.disconnect();
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerleave", onLeave);
      scene?.dispose();
      setLive(false);
    };
  }, [bezel]);

  return (
    <div
      ref={stage}
      className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:max-w-none"
      aria-label={label}
      role="group"
    >
      {FAN.map((phone) => (
        <div
          key={phone.shot}
          className={`${phone.wrap} transition-opacity duration-300 ${live ? "opacity-0" : ""}`}
        >
          <div
            data-phone
            className="relative aspect-[1320/2868] overflow-hidden rounded-[18%/8.3%] border-[5px] border-(--ft-bezel) bg-(--ft-bezel) shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)]"
          >
            <Image
              src={shots[phone.shot].src}
              alt={shots[phone.shot].alt}
              fill
              sizes="(min-width: 1024px) 220px, 30vw"
              className="rounded-[15%/7%] object-cover"
            />
          </div>
        </div>
      ))}
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-[8%] -inset-y-[12%] h-[124%] w-[116%] transition-opacity duration-300 ${
          live ? "" : "opacity-0"
        }`}
      />
    </div>
  );
}
