import ChartLegend from "./ChartLegend";

export default function BarChart({ chart }) {
  return (
    <div className="mt-2">
      <p className="text-xs">
        <span className="mr-1.5 text-sm font-semibold">{chart.total}</span>
        {chart.totalLabel}
      </p>

      {/* flexGrow makes a bigger value take more width */}
      <div className="mt-2 flex h-3 overflow-hidden rounded-full" aria-hidden="true">
        {chart.items.map((item) => (
          <div
            key={item.label}
            style={{ flexGrow: item.value, backgroundColor: item.color }}
          />
        ))}
      </div>

      <ChartLegend
        items={chart.items}
        className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 px-3"
      />
    </div>
  );
}
