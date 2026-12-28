"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-lg text-[#e36b5b]">
        解説画面を表示できませんでした。もう一度読み込んでください。
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-[#e7c36a] px-4 py-2 text-sm font-medium text-[#1a1408]"
      >
        再読み込み
      </button>
    </main>
  );
}
