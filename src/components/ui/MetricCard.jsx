import { Panel } from "./Panel";

const accentClasses = {
  clay: "text-clay",
  gold: "text-gold",
  sage: "text-sage"
};

export function MetricCard({ label, value, hint, accent = "clay" }) {
  return (
    <Panel className="h-full">
      <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">{label}</p>
      <p className={`mt-4 font-display text-4xl leading-none ${accentClasses[accent] || accentClasses.clay}`}>{value}</p>
      <p className="mt-3 text-sm text-parchment/[0.65]">{hint}</p>
    </Panel>
  );
}
