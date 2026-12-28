import { easeInOut, lerp } from "@/lib/motion";

export const HOME = "#e7c36a";
export const AWAY = "#7ec8e3";
export const BALL = "#f6f1c8";

type FieldProps = {
  highlight?: "none" | "crease" | "fan" | "arc" | "center" | "restrain";
  dim?: number;
};

export function Field({ highlight = "none", dim = 1 }: FieldProps) {
  return (
    <g opacity={dim}>
      <rect x="40" y="36" width="880" height="468" rx="8" fill="#1b6b3c" />
      <rect x="40" y="36" width="880" height="468" rx="8" fill="url(#grass)" />
      <rect
        x="40"
        y="36"
        width="880"
        height="468"
        rx="8"
        fill="none"
        stroke="#f4efe4"
        strokeWidth="3"
      />
      <line x1="262" y1="36" x2="262" y2="504" stroke="#f4efe4" strokeWidth="2.5" />
      <line x1="698" y1="36" x2="698" y2="504" stroke="#f4efe4" strokeWidth="2.5" />
      <line x1="468" y1="250" x2="492" y2="250" stroke="#f4efe4" strokeWidth="3" />
      <circle
        cx="480"
        cy="270"
        r="78"
        fill="none"
        stroke="#f4efe4"
        strokeWidth="2.5"
      />
      <GoalEnd side="left" highlight={highlight} />
      <GoalEnd side="right" highlight={highlight} />
      {highlight === "center" ? (
        <circle
          cx="480"
          cy="270"
          r="78"
          fill="none"
          stroke="#e7c36a"
          strokeWidth="5"
        />
      ) : null}
      {highlight === "restrain" ? (
        <>
          <line x1="262" y1="36" x2="262" y2="504" stroke="#e7c36a" strokeWidth="5" />
          <line x1="698" y1="36" x2="698" y2="504" stroke="#e7c36a" strokeWidth="5" />
        </>
      ) : null}
    </g>
  );
}

function GoalEnd({
  side,
  highlight,
}: {
  side: "left" | "right";
  highlight: FieldProps["highlight"];
}) {
  const goalX = side === "left" ? 118 : 842;
  const dir = side === "left" ? 1 : -1;
  const creaseStroke = highlight === "crease" ? "#e7c36a" : "#f4efe4";
  const fanStroke = highlight === "fan" ? "#e7c36a" : "#f4efe4";
  const arcStroke = highlight === "arc" ? "#e7c36a" : "#f4efe4";

  return (
    <g>
      <path
        d={`M ${goalX} ${270 - 132} A 132 132 0 0 ${side === "left" ? 1 : 0} ${goalX} ${270 + 132}`}
        fill="none"
        stroke={arcStroke}
        strokeWidth={highlight === "arc" ? 4 : 2}
      />
      <path
        d={`M ${goalX + dir * 28} ${270 - 96} A 96 96 0 0 ${side === "left" ? 1 : 0} ${goalX + dir * 28} ${270 + 96}`}
        fill="none"
        stroke={fanStroke}
        strokeWidth={highlight === "fan" ? 4 : 2}
      />
      <circle
        cx={goalX}
        cy="270"
        r="34"
        fill={highlight === "crease" ? "rgb(231 195 106 / 18%)" : "rgb(8 28 18 / 28%)"}
        stroke={creaseStroke}
        strokeWidth={highlight === "crease" ? 4 : 2.5}
      />
      <line
        x1={goalX}
        y1="254"
        x2={goalX}
        y2="286"
        stroke="#f4efe4"
        strokeWidth="4"
      />
      <rect
        x={side === "left" ? goalX - 16 : goalX}
        y="254"
        width="16"
        height="32"
        fill="none"
        stroke="#f4efe4"
        strokeWidth="2"
      />
    </g>
  );
}

export function Player({
  x,
  y,
  color,
  label,
  opacity = 1,
  scale = 1,
}: {
  x: number;
  y: number;
  color: string;
  label?: string;
  opacity?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <circle r="13" fill={color} stroke="#102016" strokeWidth="2" />
      {label ? (
        <text
          y="4"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#142016"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function Stick({
  x,
  y,
  angle,
  color = "#f4efe4",
}: {
  x: number;
  y: number;
  angle: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <line x1="0" y1="0" x2="28" y2="0" stroke={color} strokeWidth="3" />
      <ellipse cx="34" cy="0" rx="8" ry="6" fill="none" stroke={color} strokeWidth="2.5" />
    </g>
  );
}

export function Ball({
  x,
  y,
  opacity = 1,
}: {
  x: number;
  y: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r="6.5" fill={BALL} stroke="#8a7a3a" strokeWidth="1.2" />
    </g>
  );
}

export function Label({
  x,
  y,
  text,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x - text.length * 7.2}
        y={y - 14}
        width={text.length * 14.4}
        height="24"
        rx="12"
        fill="rgb(7 20 15 / 78%)"
      />
      <text
        x={x}
        y={y + 3}
        textAnchor="middle"
        fill="#f4efe4"
        fontSize="13"
        fontWeight="700"
      >
        {text}
      </text>
    </g>
  );
}

export function GrassDefs() {
  return (
    <defs>
      <pattern id="grass" width="28" height="28" patternUnits="userSpaceOnUse">
        <rect width="28" height="28" fill="#1d7342" />
        <rect width="14" height="28" fill="#1a683c" />
      </pattern>
    </defs>
  );
}

export function move(
  t: number,
  from: { x: number; y: number },
  to: { x: number; y: number },
  start: number,
  end: number,
) {
  const p = easeInOut((t - start) / Math.max(0.001, end - start));
  const clamped = Math.min(1, Math.max(0, p));
  return { x: lerp(from.x, to.x, clamped), y: lerp(from.y, to.y, clamped) };
}
