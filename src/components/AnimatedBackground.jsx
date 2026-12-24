
export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="ambient-blob ambient-blob-one" />
      <div className="ambient-blob ambient-blob-two" />
      <div className="ambient-blob ambient-blob-three" />
    </div>
  );
}
