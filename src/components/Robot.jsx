// Pixel-art robot on a 12×14 grid; each unit is one "pixel".
const BODY = [
  [5, 1, 2, 1], // antenna stalk
  [2, 2, 8, 5], // head
  [1, 3, 1, 3], // left ear
  [10, 3, 1, 3], // right ear
  [5, 7, 2, 1], // neck
  [2, 8, 8, 4], // torso
  [1, 8, 1, 3], // left arm
  [10, 8, 1, 3], // right arm
  [3, 12, 2, 2], // left leg
  [7, 12, 2, 2], // right leg
];

const SCREEN = [
  [3, 3, 6, 3], // face
  [3, 9, 6, 2], // chest panel
];

const ACCENT = [
  [5, 0, 2, 1], // antenna tip
  [4, 3, 1, 2], // left eye
  [7, 3, 1, 2], // right eye
];

const rects = (list, className) =>
  list.map(([x, y, w, h]) => (
    <rect key={`${x},${y}`} className={className} x={x} y={y} width={w} height={h} />
  ));

export default function Robot({ label }) {
  return (
    <svg
      className="robot-svg"
      viewBox="0 0 12 14"
      width="120"
      height="140"
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
    >
      {rects(BODY, 'robot-body')}
      {rects(SCREEN, 'robot-screen')}
      {rects(ACCENT, 'robot-accent')}
      <rect className="robot-dim" x="5" y="5" width="2" height="1" />
      <rect className="robot-dim" x="7" y="9" width="1" height="1" />
      <rect className="robot-dim" x="7" y="10" width="1" height="1" />
      <rect className="robot-light" x="4" y="9" width="2" height="2" />
    </svg>
  );
}
