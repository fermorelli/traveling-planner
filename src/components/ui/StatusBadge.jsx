const tones = {
  Confirmed: "bg-sage/[0.18] text-sage",
  Reserved: "bg-gold/[0.18] text-gold",
  "Pending Deposit": "bg-clay/20 text-oat",
  booked: "bg-sage/[0.18] text-sage",
  planned: "bg-gold/[0.18] text-gold",
  tentative: "bg-white/10 text-parchment/75",
  "Partially Booked": "bg-gold/[0.18] text-gold"
};

export function StatusBadge({ label }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] ${tones[label] || "bg-white/10 text-parchment/80"}`}
    >
      {label}
    </span>
  );
}
