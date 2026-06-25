/**
 * Stylized golden tree mark — echoes the Sandal logo (tree with leaves).
 * Used in the logo and as a faint decorative motif in section corners.
 */
export default function TreeMark({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* trunk */}
      <path
        d="M50 92c-2-12-2-22 0-30M50 62c-6-4-10-8-13-14M50 58c6-4 11-9 14-15"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* canopy of leaves */}
      {[
        [50, 18, 0],
        [38, 24, -25],
        [62, 24, 25],
        [28, 34, -45],
        [72, 34, 45],
        [44, 30, -12],
        [56, 30, 12],
        [22, 48, -70],
        [78, 48, 70],
        [33, 44, -35],
        [67, 44, 35],
        [50, 34, 0],
      ].map(([cx, cy, rot], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="4"
          ry="9"
          fill={color}
          opacity={i % 3 === 0 ? 0.95 : 0.7}
          transform={`rotate(${rot} ${cx} ${cy})`}
        />
      ))}
    </svg>
  );
}
