export function FilterPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
        active
          ? "border-transparent bg-parchment text-ink"
          : "border-white/10 bg-white/5 text-parchment/70 hover:border-gold/40 hover:text-parchment"
      }`}
    >
      {label}
    </button>
  );
}
