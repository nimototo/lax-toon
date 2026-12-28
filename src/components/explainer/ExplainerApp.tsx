"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

const VIDEO_NAME = "joshi-lacrosse-rules.mp4";
const VIDEO_SRC = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${VIDEO_NAME}`;
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  SCENES,
  TOTAL_DURATION,
  captionAt,
  formatTime,
  locateScene,
  sceneStart,
} from "@/lib/scenes";
import { SceneVisuals } from "./SceneVisuals";

export function ExplainerApp() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [ended, setEnded] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const spokenScene = useRef<string | null>(null);
  const timeRef = useRef(0);
  timeRef.current = time;

  const location = useMemo(() => locateScene(time), [time]);
  const caption = captionAt(location.scene, location.progress);
  const started = time > 0 || playing || ended;

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      const next = Math.min(TOTAL_DURATION, timeRef.current + delta);
      timeRef.current = next;
      setTime(next);
      if (next >= TOTAL_DURATION) {
        setPlaying(false);
        setEnded(true);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    if (!voiceOn || !playing) {
      window.speechSynthesis?.cancel();
      spokenScene.current = null;
      return;
    }
    if (spokenScene.current === location.scene.id) return;
    spokenScene.current = location.scene.id;
    speak(location.scene.voice, setVoiceError);
  }, [voiceOn, playing, location.scene.id, location.scene.voice]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === " " || event.key === "k") {
        event.preventDefault();
        togglePlay();
      }
      if (event.key === "ArrowRight") jumpScene(1);
      if (event.key === "ArrowLeft") jumpScene(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function togglePlay() {
    if (ended || time >= TOTAL_DURATION) {
      timeRef.current = 0;
      setTime(0);
      setEnded(false);
      setPlaying(true);
      return;
    }
    setPlaying((value) => !value);
  }

  function jumpScene(direction: number) {
    const nextIndex = Math.min(
      SCENES.length - 1,
      Math.max(0, location.index + direction),
    );
    const nextTime = sceneStart(nextIndex);
    timeRef.current = nextTime;
    setTime(nextTime);
    setEnded(false);
    spokenScene.current = null;
  }

  function seek(next: number) {
    timeRef.current = next;
    setTime(next);
    setEnded(next >= TOTAL_DURATION);
    spokenScene.current = null;
  }

  if (SCENES.length === 0) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-6">
        <p className="text-lg text-[#e36b5b]">
          解説シーンを読み込めませんでした。ページを再読み込みしてください。
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col gap-5 overflow-x-hidden px-4 py-5 md:px-6 md:py-7">
      <header className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm tracking-[0.18em] text-[#e7c36a]">WOMEN&apos;S FIELD LACROSSE</p>
          <h1 className="font-display text-3xl leading-tight md:text-4xl">
            女子ラクロス ルール解説
          </h1>
        </div>
        <div className="flex max-w-md flex-col items-start gap-3">
          <p className="text-sm leading-6 text-[#c5d2c8]">
            日本ラクロス協会 2026年度女子ルールに沿った入門アニメです。再生ボタンで始まります。
          </p>
          <a
            href={VIDEO_SRC}
            download={VIDEO_NAME}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#e7c36a] px-4 text-sm font-medium text-[#1a1408]"
          >
            <Download className="size-4" />
            動画を保存
          </a>
        </div>
      </header>

      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0b1c15] shadow-[0_24px_80px_rgb(0_0_0_/_35%)]">
          <div className="relative aspect-video bg-[#07140f]">
            <SceneVisuals id={location.scene.id} progress={location.progress} />
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4">
              <span className="rounded-full bg-black/45 px-3 py-1 text-xs tracking-wide text-[#f4efe4]">
                {location.scene.chapter}
              </span>
              <span className="rounded-full bg-black/45 px-3 py-1 text-xs text-[#f4efe4]">
                {location.index + 1} / {SCENES.length}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pb-4 pt-16 md:block">
              <p className="font-display text-xl text-[#e7c36a] md:text-2xl">
                {location.scene.title}
              </p>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-[#f4efe4] md:text-base">
                {caption}
              </p>
            </div>
            {!started ? (
              <button
                type="button"
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/35"
                aria-label="解説を再生"
              >
                <span className="flex size-20 items-center justify-center rounded-full bg-[#e7c36a] text-[#1a1408] shadow-lg">
                  <Play className="size-8 fill-current" />
                </span>
              </button>
            ) : null}
            {ended ? (
              <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                <Button size="lg" onClick={togglePlay} className="h-11 px-5 text-base">
                  <RotateCcw />
                  もう一度見る
                </Button>
              </div>
            ) : null}
          </div>

          <div className="border-t border-white/10 px-4 py-3 md:hidden">
            <p className="font-display text-lg text-[#e7c36a]">{location.scene.title}</p>
            <p className="mt-1 text-sm leading-6 text-[#f4efe4]">{caption}</p>
          </div>

          <div className="flex flex-col gap-3 px-4 py-4">
            <Slider
              min={0}
              max={TOTAL_DURATION}
              step={0.1}
              value={[time]}
              onValueChange={(value) => {
                const next = Array.isArray(value) ? value[0] : value;
                if (typeof next === "number") seek(next);
              }}
              aria-label="再生位置"
            />
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="icon"
                onClick={() => jumpScene(-1)}
                aria-label="前の章"
              >
                <SkipBack />
              </Button>
              <Button onClick={togglePlay} className="min-w-24" aria-label={playing ? "一時停止" : "再生"}>
                {playing ? <Pause /> : <Play />}
                {playing ? "停止" : "再生"}
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => jumpScene(1)}
                aria-label="次の章"
              >
                <SkipForward />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  setVoiceOn((value) => !value);
                  setVoiceError(null);
                }}
                aria-label={voiceOn ? "読み上げをオフ" : "読み上げをオン"}
              >
                {voiceOn ? <Volume2 /> : <VolumeX />}
              </Button>
              <p className="ml-auto text-sm tabular-nums text-[#c5d2c8]">
                {formatTime(time)} / {formatTime(TOTAL_DURATION)}
              </p>
            </div>
            {voiceError ? (
              <p className="text-sm text-[#e36b5b]">{voiceError}</p>
            ) : (
              <p className="text-xs text-[#c5d2c8]">
                読み上げは端末の日本語音声を使います。字幕だけでも最後まで見られます。
              </p>
            )}
          </div>
        </section>

        <aside className="min-w-0 rounded-3xl border border-white/10 bg-[#0b1c15] p-4">
          <div className="mb-3 flex items-end justify-between gap-3">
            <h2 className="text-sm tracking-[0.16em] text-[#e7c36a]">チャプター</h2>
            <p className="text-xs text-[#c5d2c8] lg:hidden">横にスワイプ</p>
          </div>
          <ol className="flex max-w-full gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {SCENES.map((scene, index) => {
              const active = index === location.index;
              return (
                <li key={scene.id} className="min-w-40 lg:min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      seek(sceneStart(index));
                      setPlaying(true);
                    }}
                    className={`w-full rounded-2xl px-3 py-2 text-left transition ${
                      active
                        ? "bg-[#e7c36a] text-[#1a1408]"
                        : "bg-white/5 text-[#f4efe4] hover:bg-white/10"
                    }`}
                  >
                    <span className="block text-[11px] opacity-70">
                      {String(index + 1).padStart(2, "0")} {scene.chapter}
                    </span>
                    <span className="block text-sm font-medium">{scene.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>

      <section className="rounded-3xl border border-white/10 bg-[#0b1c15] p-4 md:p-5">
        <h2 className="font-display text-xl text-[#e7c36a]">スマホに保存する</h2>
        <p className="mt-2 text-sm leading-6 text-[#c5d2c8]">
          約2分30秒のMP4です。字幕と読み上げが入っています。ファイルサイズは約3.5MBです。
        </p>
        <video
          className="mt-4 aspect-video w-full max-w-3xl rounded-2xl bg-black"
          controls
          playsInline
          preload="metadata"
          src={VIDEO_SRC}
        >
          お使いのブラウザでは動画を再生できません。
        </video>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={VIDEO_SRC}
            download={VIDEO_NAME}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#e7c36a] px-4 text-sm font-medium text-[#1a1408]"
          >
            <Download className="size-4" />
            動画を保存
          </a>
          <a
            href={VIDEO_SRC}
            className="inline-flex h-10 items-center rounded-lg border border-white/15 px-4 text-sm text-[#f4efe4]"
          >
            動画ファイルを開く
          </a>
        </div>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-[#c5d2c8]">
          <li>iPhone: 動画が開いたら、共有ボタンから「ビデオを保存」を選びます。</li>
          <li>Android: 「動画を保存」を押すと、ダウンロードフォルダに入ります。</li>
        </ul>
      </section>

      <footer className="pb-4 text-xs leading-6 text-[#c5d2c8]">
        要約の対象は10人制の女子フィールドラクロスです。試合時間や細則は大会規約で変わることがあります。正式な判断は日本ラクロス協会の公式ルールブックを確認してください。
      </footer>
    </main>
  );
}

function speak(text: string, onError: (message: string | null) => void) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    onError("この端末では読み上げを使えません。字幕でご覧ください。");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 1.02;
  utterance.onerror = () => {
    onError("読み上げを開始できませんでした。字幕でご覧ください。");
  };
  window.speechSynthesis.speak(utterance);
}
