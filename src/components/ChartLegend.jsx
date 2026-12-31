// One coloured square with its label and value, e.g. "Failed (1689)".
function LegendItem({ item }) {
  return (
    <li className="flex items-center gap-2 text-xs">
      <span
        className="size-2.5 shrink-0 rounded-xs"
        style={{ backgroundColor: item.color }}
      />
      {item.label} ({item.value})
    </li>
  );
}

export default function ChartLegend({ items, className }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <LegendItem key={item.label} item={item} />
      ))}
    </ul>
  );
}
