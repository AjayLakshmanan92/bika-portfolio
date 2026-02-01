export default function Logo({ width = 220 }) {
  return (
    <svg
      width={width}
      viewBox="0 0 320 80"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bika Web Logo"
      role="img"
    >
      <title>Bika Web</title>

      <text x="10" y="50" fontFamily="Inter, Arial" fontSize="40" fontWeight="700" fill="#38bdf8">
        BIKA
      </text>

      <text x="140" y="50" fontFamily="Inter, Arial" fontSize="40" fontWeight="400" fill="#e5e7eb">
        WEB
      </text>

      <line x1="10" y1="60" x2="250" y2="60" stroke="#38bdf8" strokeWidth="3" />
    </svg>
  );
}
