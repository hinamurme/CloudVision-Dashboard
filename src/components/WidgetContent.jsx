import { ChartNoAxesCombined } from "lucide-react";
import BarChart from "./BarChart";
import DonutChart from "./DonutChart";

// Chooses what to show inside a widget. The chart type comes from the JSON.
export default function WidgetContent({ widget }) {
  const chartType = widget.chart?.type;

  if (chartType === "donut") {
    return <DonutChart chart={widget.chart} />;
  }

  if (chartType === "bar") {
    return <BarChart chart={widget.chart} />;
  }

  if (chartType === "empty") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-1">
        <ChartNoAxesCombined
          size={38}
          strokeWidth={1}
          className="text-slate-400"
        />
        <p className="text-xs">{widget.text}</p>
      </div>
    );
  }

  // Widgets created by the user have no chart, so we show their text.
  return (
    <p className="mt-2 text-xs leading-5 text-slate-600 wrap-break-word">
      {widget.text}
    </p>
  );
}
