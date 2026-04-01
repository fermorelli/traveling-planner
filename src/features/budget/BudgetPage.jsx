import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { Panel } from "../../components/ui/Panel";
import { formatMoney } from "../../lib/trip-utils";

export function BudgetPage({ expenses, budget }) {
  const hasSpend = expenses.some((expense) => expense.amount > 0);

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Financial planning"
        title="Budget"
        description="A lightweight spending view with enough clarity to make smart trip decisions without turning the experience into a spreadsheet."
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel className="min-h-[420px]">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Trip budget</p>
                <h3 className="mt-4 font-display text-6xl leading-none text-parchment">{formatMoney(budget.totalBudget)}</h3>
                <p className="mt-3 text-sm text-parchment/60">Planned spend so far: {formatMoney(budget.planned)}</p>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full rounded-full bg-gradient-to-r from-clay via-gold to-sage" style={{ width: `${budget.percentUsed}%` }} />
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-parchment/40">Remaining</p>
                  <p className="mt-2 text-xl font-semibold text-parchment">{formatMoney(budget.remaining)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-parchment/40">Largest category</p>
                  <p className="mt-2 text-xl font-semibold text-parchment">{budget.largestCategory.category}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-parchment/40">Daily average</p>
                  <p className="mt-2 text-xl font-semibold text-parchment">{formatMoney(budget.dailyAverage)}</p>
                </div>
              </div>
            </div>

            <div className="h-[280px]">
              {hasSpend ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={expenses} innerRadius={78} outerRadius={112} dataKey="amount" stroke="none" paddingAngle={3}>
                      {expenses.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#2C2926",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "16px",
                        color: "#F4EEE6"
                      }}
                      formatter={(value) => formatMoney(value)}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center rounded-[1.8rem] border border-dashed border-white/[0.12] bg-white/[0.03] p-6 text-center text-sm leading-6 text-parchment/[0.66]">
                  Add initial budget assumptions to unlock the category split and spending chart.
                </div>
              )}
            </div>
          </div>
        </Panel>

        <div className="grid gap-5">
          {expenses.map((expense) => (
            <Panel key={expense.id}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-parchment">{expense.category}</p>
                  <p className="mt-1 text-sm text-parchment/[0.55]">Allocated for this trip</p>
                </div>
                <p className="text-xl font-semibold text-parchment">{formatMoney(expense.amount)}</p>
              </div>
              <div className="mt-4 h-2 rounded-full bg-white/[0.07]">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${Math.round((expense.amount / budget.totalBudget) * 100)}%`, backgroundColor: expense.color }}
                />
              </div>
            </Panel>
          ))}
          {!hasSpend && (
            <Panel>
              <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Blank budget</p>
              <p className="mt-3 text-sm leading-6 text-parchment/[0.68]">
                This trip does not have any estimated costs yet. Add rough amounts by category to start seeing where the budget is going.
              </p>
            </Panel>
          )}
        </div>
      </div>
    </section>
  );
}
