import { appear, easeInOut, lerp, span } from "@/lib/motion";
import type { SceneId } from "@/lib/scenes";
import {
  AWAY,
  Ball,
  Field,
  GrassDefs,
  HOME,
  Label,
  Player,
  Stick,
  move,
} from "./FieldArt";

export function SceneVisuals({
  id,
  progress,
}: {
  id: SceneId;
  progress: number;
}) {
  return (
    <svg
      viewBox="0 0 960 540"
      className="h-full w-full"
      role="img"
      aria-label="ルール解説のアニメーション"
    >
      <GrassDefs />
      <rect width="960" height="540" fill="#07140f" />
      {renderScene(id, progress)}
    </svg>
  );
}

function renderScene(id: SceneId, t: number) {
  switch (id) {
    case "intro":
      return <Intro t={t} />;
    case "match":
      return <Match t={t} />;
    case "field":
      return <FieldTour t={t} />;
    case "gear":
      return <Gear t={t} />;
    case "draw":
      return <Draw t={t} />;
    case "carry":
      return <Carry t={t} />;
    case "check":
      return <Check t={t} />;
    case "crease":
      return <Crease t={t} />;
    case "offside":
      return <Offside t={t} />;
    case "fouls":
      return <Fouls t={t} />;
    case "goalmouth":
      return <Goalmouth t={t} />;
    case "recap":
      return <Recap t={t} />;
  }
}

function Intro({ t }: { t: number }) {
  const runner = move(t, { x: 180, y: 300 }, { x: 620, y: 230 }, 0.08, 0.72);
  const ballX = lerp(runner.x + 28, 820, easeInOut(span(t, 0.72, 0.92)));
  const ballY = lerp(runner.y - 8, 270, easeInOut(span(t, 0.72, 0.92)));
  return (
    <g>
      <Field dim={0.92} />
      <Player x={runner.x} y={runner.y} color={HOME} label="A" />
      <Stick x={runner.x + 8} y={runner.y - 4} angle={-18} />
      <Player x={700} y={250} color={AWAY} label="D" opacity={appear(t, 0.2)} />
      <Player x={842} y={270} color={AWAY} label="G" />
      <Ball x={t < 0.72 ? runner.x + 30 : ballX} y={t < 0.72 ? runner.y - 10 : ballY} />
      <text
        x="480"
        y="92"
        textAnchor="middle"
        fill="#f4efe4"
        fontSize="34"
        fontWeight="700"
        opacity={appear(t, 0.02)}
      >
        女子フィールドラクロス
      </text>
    </g>
  );
}

function Match({ t }: { t: number }) {
  const home = [
    [150, 270],
    [210, 180],
    [210, 360],
    [300, 140],
    [300, 400],
    [390, 220],
    [390, 320],
    [470, 180],
    [470, 360],
    [520, 270],
  ];
  const away = home.map(([x, y]) => [960 - x, y] as const);
  return (
    <g>
      <Field />
      {home.map(([x, y], i) => (
        <Player
          key={`h${i}`}
          x={x}
          y={y}
          color={HOME}
          label={i === 0 ? "G" : undefined}
          opacity={appear(t, 0.04 + i * 0.03)}
        />
      ))}
      {away.map(([x, y], i) => (
        <Player
          key={`a${i}`}
          x={x}
          y={y}
          color={AWAY}
          label={i === 0 ? "G" : undefined}
          opacity={appear(t, 0.08 + i * 0.03)}
        />
      ))}
      <Label x={250} y={78} text="ホーム 10人" opacity={appear(t, 0.2)} />
      <Label x={710} y={78} text="アウェイ 10人" opacity={appear(t, 0.28)} />
      <g opacity={appear(t, 0.52)}>
        <rect x="355" y="118" width="250" height="36" rx="18" fill="rgb(7 20 15 / 78%)" />
        <text x="480" y="142" textAnchor="middle" fill="#f4efe4" fontSize="16" fontWeight="700">
          15分 × 4クォーター
        </text>
      </g>
    </g>
  );
}

function FieldTour({ t }: { t: number }) {
  const highlight =
    t < 0.28 ? "none" : t < 0.48 ? "crease" : t < 0.66 ? "fan" : t < 0.82 ? "arc" : "center";
  return (
    <g>
      <Field highlight={highlight} />
      <Label x={118} y={210} text="ゴールサークル 3m" opacity={appear(t, 0.3)} />
      <Label x={210} y={150} text="11mファン" opacity={appear(t, 0.5)} />
      <Label x={250} y={108} text="15m半円" opacity={appear(t, 0.68)} />
      <Label x={480} y={168} text="センターサークル" opacity={appear(t, 0.84)} />
      <Label x={480} y={78} text="長さ 100m" opacity={appear(t, 0.08)} />
    </g>
  );
}

function Gear({ t }: { t: number }) {
  const ballDrop = lerp(210, 268, easeInOut(span(t, 0.18, 0.42)));
  return (
    <g>
      <rect x="70" y="70" width="820" height="400" rx="28" fill="#10241b" />
      <g transform="translate(180 250)">
        <line x1="0" y1="70" x2="0" y2="-40" stroke="#f4efe4" strokeWidth="8" />
        <path
          d="M -28 -48 Q 0 -92 28 -48 L 18 -18 Q 0 -8 -18 -18 Z"
          fill="none"
          stroke="#e7c36a"
          strokeWidth="5"
        />
        <Ball x={0} y={ballDrop - 250} />
      </g>
      <text x="180" y="430" textAnchor="middle" fill="#f4efe4" fontSize="18" fontWeight="700">
        クロス
      </text>
      <g opacity={appear(t, 0.42)} transform="translate(480 230)">
        <ellipse cx="0" cy="0" rx="70" ry="28" fill="none" stroke="#7ec8e3" strokeWidth="6" />
        <circle cx="-28" cy="0" r="16" fill="rgb(126 200 227 / 18%)" stroke="#7ec8e3" strokeWidth="3" />
        <circle cx="28" cy="0" r="16" fill="rgb(126 200 227 / 18%)" stroke="#7ec8e3" strokeWidth="3" />
        <text x="0" y="120" textAnchor="middle" fill="#f4efe4" fontSize="18" fontWeight="700">
          アイガード必須
        </text>
      </g>
      <g opacity={appear(t, 0.62)} transform="translate(740 230)">
        <path
          d="M -46 8 Q 0 42 46 8 Q 30 -18 0 -10 Q -30 -18 -46 8"
          fill="#f4efe4"
        />
        <text x="0" y="120" textAnchor="middle" fill="#f4efe4" fontSize="18" fontWeight="700">
          マウスガード
        </text>
      </g>
    </g>
  );
}

function Draw({ t }: { t: number }) {
  const set = appear(t, 0.05);
  const launch = easeInOut(span(t, 0.48, 0.78));
  const ballY = lerp(258, 150, launch);
  const leftX = lerp(456, 400, launch);
  const rightX = lerp(504, 560, launch);
  return (
    <g>
      <Field highlight="center" />
      <Player x={leftX} y={286} color={HOME} opacity={set} />
      <Player x={rightX} y={286} color={AWAY} opacity={set} />
      <Stick x={448} y={268} angle={t < 0.48 ? 8 : -40} />
      <Stick x={512} y={268} angle={t < 0.48 ? 172 : 220} color="#d7eef6" />
      <Ball x={480} y={t < 0.48 ? 258 : ballY} />
      <Label x={480} y={120} text={t < 0.48 ? "レディ" : "笛で打ち上げ"} opacity={appear(t, 0.2)} />
      <Player x={360} y={180} color={HOME} opacity={appear(t, 0.12)} />
      <Player x={600} y={180} color={AWAY} opacity={appear(t, 0.12)} />
      <Player x={360} y={360} color={HOME} opacity={appear(t, 0.16)} />
      <Player x={600} y={360} color={AWAY} opacity={appear(t, 0.16)} />
    </g>
  );
}

function Carry({ t }: { t: number }) {
  const first = move(t, { x: 240, y: 300 }, { x: 400, y: 250 }, 0.05, 0.38);
  const pass = easeInOut(span(t, 0.4, 0.62));
  const second = move(t, { x: 560, y: 200 }, { x: 720, y: 250 }, 0.64, 0.92);
  const ball =
    t < 0.4
      ? { x: first.x + 24, y: first.y - 8 }
      : t < 0.62
        ? { x: lerp(424, 560, pass), y: lerp(242, 192, pass) }
        : { x: second.x + 24, y: second.y - 8 };
  return (
    <g>
      <Field />
      <Player x={first.x} y={first.y} color={HOME} label="A" />
      <Stick x={first.x + 8} y={first.y - 2} angle={-20} />
      <Player x={t < 0.62 ? 560 : second.x} y={t < 0.62 ? 200 : second.y} color={HOME} label="B" />
      <Player x={640} y={320} color={AWAY} label="D" />
      <Ball x={ball.x} y={ball.y} />
      <Label x={480} y={90} text="歩数制限なし" opacity={appear(t, 0.1)} />
    </g>
  );
}

function Check({ t }: { t: number }) {
  const tap = span(t, 0.18, 0.36);
  const loose = span(t, 0.34, 0.55);
  const foul = appear(t, 0.62);
  return (
    <g>
      <Field />
      <Player x={420} y={270} color={HOME} label="A" />
      <Stick x={432} y={258} angle={-10} />
      <Player x={500} y={250} color={AWAY} label="D" />
      <Stick
        x={488}
        y={246}
        angle={lerp(200, 250, easeInOut(tap))}
        color="#d7eef6"
      />
      <Ball
        x={t < 0.34 ? 456 : lerp(456, 390, easeInOut(loose))}
        y={t < 0.34 ? 252 : lerp(252, 310, easeInOut(loose))}
      />
      <Label x={300} y={110} text="クロスへのチェックは合法" opacity={appear(t, 0.08)} />
      <g opacity={foul}>
        <Player x={420} y={400} color={HOME} />
        <Player x={470} y={400} color={AWAY} />
        <line x1="400" y1="372" x2="490" y2="428" stroke="#e36b5b" strokeWidth="6" />
        <line x1="490" y1="372" x2="400" y2="428" stroke="#e36b5b" strokeWidth="6" />
        <Label x={640} y={360} text="体への接触は反則" />
      </g>
    </g>
  );
}

function Crease({ t }: { t: number }) {
  const step = easeInOut(span(t, 0.12, 0.38));
  const attackerX = lerp(210, 150, step);
  const count = Math.min(5, Math.floor(span(t, 0.55, 0.95) * 5) + (t > 0.55 ? 1 : 0));
  return (
    <g>
      <Field highlight="crease" />
      <Player x={118} y={270} color={AWAY} label="G" />
      <Player x={attackerX} y={250} color={HOME} label="A" />
      <Ball x={118} y={258} opacity={appear(t, 0.55)} />
      <Label x={250} y={120} text="攻撃はサークルに入れない" opacity={appear(t, 0.08)} />
      {t > 0.38 && t < 0.55 ? (
        <Label x={280} y={360} text="インザクリース" />
      ) : null}
      {t >= 0.55 ? (
        <Label x={300} y={360} text={`ゴーリーの制限時間 ${count} / 5秒`} />
      ) : null}
    </g>
  );
}

function Offside({ t }: { t: number }) {
  const attackers = [
    [320, 180],
    [320, 270],
    [320, 360],
    [400, 200],
    [400, 340],
    [470, 270],
  ];
  const extraX = lerp(560, 500, easeInOut(span(t, 0.28, 0.55)));
  return (
    <g>
      <Field highlight="restrain" />
      {attackers.map(([x, y], i) => (
        <Player key={i} x={x} y={y} color={HOME} opacity={appear(t, 0.05 + i * 0.03)} />
      ))}
      <Player x={extraX} y={270} color={HOME} label="7" opacity={appear(t, 0.22)} />
      <Label x={250} y={90} text="攻撃エリアは最大6人" opacity={appear(t, 0.08)} />
      {t > 0.55 ? <Label x={430} y={360} text="7人目はオフサイド" /> : null}
      <Label x={760} y={90} text="守備エリアは最大7人" opacity={appear(t, 0.7)} />
    </g>
  );
}

function Fouls({ t }: { t: number }) {
  const clear = easeInOut(span(t, 0.28, 0.62));
  return (
    <g>
      <Field />
      <Player x={430} y={270} color={HOME} label="A" />
      <Ball x={448} y={258} />
      <Player
        x={lerp(470, 560, clear)}
        y={lerp(270, 270, clear)}
        color={AWAY}
        label="D"
      />
      <circle
        cx="430"
        cy="270"
        r={lerp(18, 70, clear)}
        fill="none"
        stroke="#e7c36a"
        strokeWidth="3"
        strokeDasharray="8 8"
        opacity={appear(t, 0.24)}
      />
      <Label x={430} y={150} text="フリーポジション" opacity={appear(t, 0.1)} />
      <Label x={560} y={340} text="反則者は4m離れる" opacity={appear(t, 0.5)} />
    </g>
  );
}

function Goalmouth({ t }: { t: number }) {
  const block = t > 0.28 && t < 0.5;
  const three = t >= 0.52;
  const count = Math.min(3, Math.floor(span(t, 0.58, 0.92) * 3) + (t > 0.58 ? 1 : 0));
  return (
    <g>
      <Field highlight={three ? "fan" : "arc"} />
      <Player x={118} y={270} color={AWAY} label="G" />
      <Player x={250} y={250} color={HOME} label="A" />
      <Ball x={268} y={240} />
      <path
        d="M 250 250 L 118 236 L 118 304 Z"
        fill="rgb(231 195 106 / 22%)"
        opacity={appear(t, 0.08)}
      />
      <Player
        x={block ? 190 : 300}
        y={block ? 268 : 340}
        color={AWAY}
        label="D"
      />
      {!three ? (
        <Label
          x={360}
          y={110}
          text={block ? "シュートコースを塞ぐと反則" : "シューティングスペース"}
        />
      ) : (
        <>
          <Player x={200} y={200} color={AWAY} label="D" />
          <Label x={360} y={110} text={`マークなしで ${count} 秒`} />
        </>
      )}
    </g>
  );
}

function Recap({ t }: { t: number }) {
  const items = [
    { label: "ドローで始まる", at: 0.05 },
    { label: "パスで運ぶ", at: 0.22 },
    { label: "クロスをチェック", at: 0.4 },
    { label: "ゴール前は安全優先", at: 0.58 },
  ];
  return (
    <g>
      <Field dim={0.55} />
      {items.map((item, i) => (
        <g key={item.label} opacity={appear(t, item.at)}>
          <rect
            x="250"
            y={120 + i * 80}
            width="460"
            height="58"
            rx="16"
            fill="rgb(7 20 15 / 82%)"
          />
          <text
            x="480"
            y={156 + i * 80}
            textAnchor="middle"
            fill="#f4efe4"
            fontSize="24"
            fontWeight="700"
          >
            {item.label}
          </text>
        </g>
      ))}
    </g>
  );
}
