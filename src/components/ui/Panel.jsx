export function Panel({ className = "", children }) {
  return (
    <div
      className={`rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-5 shadow-soft backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}
