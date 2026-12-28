export type SceneId =
  | "intro"
  | "match"
  | "field"
  | "gear"
  | "draw"
  | "carry"
  | "check"
  | "crease"
  | "offside"
  | "fouls"
  | "goalmouth"
  | "recap";

export type Scene = {
  id: SceneId;
  chapter: string;
  title: string;
  duration: number;
  captions: { at: number; text: string }[];
  voice: string;
};

export const SCENES: Scene[] = [
  {
    id: "intro",
    chapter: "はじめに",
    title: "女子ラクロスとは",
    duration: 11,
    captions: [
      { at: 0, text: "女子フィールドラクロスは、クロスでボールを運び、相手ゴールへ入れる競技です。" },
      { at: 0.48, text: "男子のような激しいボディチェックはなく、パスとクロスワークが中心です。" },
    ],
    voice:
      "女子フィールドラクロスは、クロスでボールを運び、相手ゴールへ入れる競技です。男子のような激しいボディチェックはなく、パスとクロスワークが中心です。",
  },
  {
    id: "match",
    chapter: "試合の形",
    title: "人数と時間",
    duration: 12,
    captions: [
      { at: 0, text: "フィールドに出られるのは、1チーム最大10人。そのうち1人がゴールキーパーです。" },
      { at: 0.5, text: "試合は15分を4クォーター。得点の多いチームが勝ちます。" },
    ],
    voice:
      "フィールドに出られるのは、1チーム最大10人。そのうち1人がゴールキーパーです。試合は15分を4クォーター。得点の多いチームが勝ちます。",
  },
  {
    id: "field",
    chapter: "フィールド",
    title: "コートの見方",
    duration: 14,
    captions: [
      { at: 0, text: "公式試合のフィールドは、長さ100メートルが基本です。" },
      { at: 0.32, text: "ゴール前には半径3メートルのゴールサークル、11メートルファン、15メートル半円があります。" },
      { at: 0.68, text: "中央には半径9メートルのセンターサークル。ドローはここで行われます。" },
    ],
    voice:
      "公式試合のフィールドは、長さ100メートルが基本です。ゴール前には半径3メートルのゴールサークル、11メートルファン、15メートル半円があります。中央には半径9メートルのセンターサークル。ドローはここで行われます。",
  },
  {
    id: "gear",
    chapter: "用具",
    title: "クロスと装具",
    duration: 12,
    captions: [
      { at: 0, text: "ボールはクロスのポケットに入れて扱います。手で直接つかむことはできません。" },
      { at: 0.5, text: "フィールド選手はアイガードが必須。全員がマウスガードを着けます。" },
    ],
    voice:
      "ボールはクロスのポケットに入れて扱います。手で直接つかむことはできません。フィールド選手はアイガードが必須。全員がマウスガードを着けます。",
  },
  {
    id: "draw",
    chapter: "開始",
    title: "ドロー",
    duration: 13,
    captions: [
      { at: 0, text: "各クォーターの開始と、得点のあとは、センターでドローをします。" },
      { at: 0.46, text: "2人が背中合わせにクロスをセットし、笛と同時にボールを頭より高く打ち上げます。" },
    ],
    voice:
      "各クォーターの開始と、得点のあとは、センターでドローをします。2人が背中合わせにクロスをセットし、笛と同時にボールを頭より高く打ち上げます。",
  },
  {
    id: "carry",
    chapter: "運び方",
    title: "パスとラン",
    duration: 12,
    captions: [
      { at: 0, text: "ボールを持ったまま走れます。歩数の制限はありません。" },
      { at: 0.5, text: "仲間へパスをつなぎ、空いたスペースへボールを動かします。" },
    ],
    voice:
      "ボールを持ったまま走れます。歩数の制限はありません。仲間へパスをつなぎ、空いたスペースへボールを動かします。",
  },
  {
    id: "check",
    chapter: "守備",
    title: "チェック",
    duration: 12,
    captions: [
      { at: 0, text: "守備は、相手のクロスをチェックしてボールを落とさせます。" },
      { at: 0.5, text: "体や頭を叩く、押す、つかむといった接触は反則です。" },
    ],
    voice:
      "守備は、相手のクロスをチェックしてボールを落とさせます。体や頭を叩く、押す、つかむといった接触は反則です。",
  },
  {
    id: "crease",
    chapter: "ゴール前",
    title: "ゴールサークル",
    duration: 13,
    captions: [
      { at: 0, text: "攻撃側は、半径3メートルのゴールサークルに入れません。線を踏むのも反則です。" },
      { at: 0.52, text: "ゴーリーがサークル内でボールを持ったら、5秒以内に外へ出します。" },
    ],
    voice:
      "攻撃側は、半径3メートルのゴールサークルに入れません。線を踏むのも反則です。ゴーリーがサークル内でボールを持ったら、5秒以内に外へ出します。",
  },
  {
    id: "offside",
    chapter: "人数制限",
    title: "オフサイド",
    duration: 12,
    captions: [
      { at: 0, text: "攻撃エリアに入れる攻撃側は最大6人。守備エリアに入れる守備側は最大7人です。" },
      { at: 0.52, text: "ゴールキーパーは、相手の攻撃エリアへ入ることができません。" },
    ],
    voice:
      "攻撃エリアに入れる攻撃側は最大6人。守備エリアに入れる守備側は最大7人です。ゴールキーパーは、相手の攻撃エリアへ入ることができません。",
  },
  {
    id: "fouls",
    chapter: "反則",
    title: "フリーポジション",
    duration: 13,
    captions: [
      { at: 0, text: "反則の基本処置はフリーポジション。相手にボールが渡ります。" },
      { at: 0.48, text: "反則した選手は4メートル離れ、ほかの選手も4メートル以上離れます。" },
    ],
    voice:
      "反則の基本処置はフリーポジション。相手にボールが渡ります。反則した選手は4メートル離れ、ほかの選手も4メートル以上離れます。",
  },
  {
    id: "goalmouth",
    chapter: "安全",
    title: "ゴール前のルール",
    duration: 14,
    captions: [
      { at: 0, text: "15メートル半円の中でシュート体勢の選手がいるとき、守備はシュートコースを塞げません。" },
      { at: 0.5, text: "11メートルファンでは、マークしていない守備は3秒以上とどまれません。" },
    ],
    voice:
      "15メートル半円の中でシュート体勢の選手がいるとき、守備はシュートコースを塞げません。11メートルファンでは、マークしていない守備は3秒以上とどまれません。",
  },
  {
    id: "recap",
    chapter: "まとめ",
    title: "観戦のポイント",
    duration: 12,
    captions: [
      { at: 0, text: "試合を見るときは、ドロー、パス回し、チェック、ゴール前の攻防に注目してください。" },
      { at: 0.52, text: "この動画は入門向けの要約です。大会ごとの細則は公式ルールブックで確認してください。" },
    ],
    voice:
      "試合を見るときは、ドロー、パス回し、チェック、ゴール前の攻防に注目してください。この動画は入門向けの要約です。大会ごとの細則は公式ルールブックで確認してください。",
  },
];

export const TOTAL_DURATION = SCENES.reduce((sum, scene) => sum + scene.duration, 0);

export function sceneStart(index: number) {
  return SCENES.slice(0, index).reduce((sum, scene) => sum + scene.duration, 0);
}

export function locateScene(time: number) {
  let remaining = Math.max(0, time);
  for (let index = 0; index < SCENES.length; index += 1) {
    const scene = SCENES[index];
    if (remaining < scene.duration || index === SCENES.length - 1) {
      const local = Math.min(remaining, scene.duration);
      return {
        index,
        scene,
        local,
        progress: scene.duration === 0 ? 0 : local / scene.duration,
      };
    }
    remaining -= scene.duration;
  }
  const last = SCENES[SCENES.length - 1];
  return { index: SCENES.length - 1, scene: last, local: last.duration, progress: 1 };
}

export function captionAt(scene: Scene, progress: number) {
  let current = scene.captions[0]?.text ?? "";
  for (const caption of scene.captions) {
    if (progress >= caption.at) current = caption.text;
  }
  return current;
}

export function formatTime(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
