"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  TOTAL_DURATION,
  captionAt,
  locateScene,
} from "@/lib/scenes";
import { SceneVisuals } from "./SceneVisuals";

export function ExportPlayer() {
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(false);
  const timeRef = useRef(0);

  const location = useMemo(() => locateScene(time), [time]);
  const caption = captionAt(location.scene, location.progress);
  const done = time >= TOTAL_DURATION;

  useEffect(() => {
    let cancelled = false;
    const start = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      if (cancelled) return;
      setStarted(true);
      let frame = 0;
      let last = performance.now();
      const tick = (now: number) => {
        const delta = (now - last) / 1000;
        last = now;
        const next = Math.min(TOTAL_DURATION, timeRef.current + delta);
        timeRef.current = next;
        setTime(next);
        if (next < TOTAL_DURATION) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      cleanup = () => cancelAnimationFrame(frame);
    };
    let cleanup = () => {};
    void start();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <main
      className="relative h-[720px] w-[1280px] overflow-hidden bg-[#07140f] text-[#f4efe4]"
      data-export-started={started ? "true" : "false"}
      data-export-done={done ? "true" : "false"}
    >
      <style>{`nextjs-portal { display: none !important; }`}</style>
      <div className="absolute inset-x-0 top-0 h-[548px]">
        <SceneVisuals id={location.scene.id} progress={location.progress} />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[172px] flex-col justify-center bg-[#07140f] px-10">
        <p className="text-sm tracking-[0.16em] text-[#e7c36a]">
          {location.scene.chapter}　{location.index + 1} / 12
        </p>
        <p className="font-display mt-1 text-3xl text-[#e7c36a]">
          {location.scene.title}
        </p>
        <p className="mt-2 text-lg leading-7 text-[#f4efe4]">{caption}</p>
      </div>
    </main>
  );
}
