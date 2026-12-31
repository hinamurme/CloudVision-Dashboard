import ChartLegend from "./ChartLegend";

export default function DonutChart({ chart }) {
  const sum = chart.items.reduce((total, item) => total + item.value, 0);

  // Each slice starts where the previous slices end. All values are percentages.
  const slices = chart.items.map((item, index) => {
    const previousItems = chart.items.slice(0, index);
    const previousSum = previousItems.reduce(
      (total, item) => total + item.value,
      0
    );
    return {
      ...item,
      percent: (item.value / sum) * 100,
      start: (previousSum / sum) * 100,
    };
  });

  return (
    <div className="flex flex-1 items-center gap-4">
      <div className="relative size-32 shrink-0">
        {/* Rotate and flip, so slices start at the top and go to the left */}
        <svg viewBox="0 0 100 100" className="-scale-x-100 rotate-90" aria-hidden="true">
          {slices.map((slice) => (
            <circle
              key={slice.label}
              cx="50"
              cy="50"
              r="41"
              fill="none"
              stroke={slice.color}
              strokeWidth="17"
              pathLength="100"
              strokeDasharray={`${slice.percent} ${100 - slice.percent}`}
              strokeDashoffset={-slice.start}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm leading-4 font-semibold">{chart.total}</span>
          <span className="text-[10px] leading-3">{chart.totalLabel}</span>
        </div>
      </div>

      <div className="flex flex-1 justify-center">
        <ChartLegend items={chart.items} className="space-y-1" />
      </div>
    </div>
  );
}
