import { useState } from "react";
import { useDispatch } from "react-redux";
import { ChevronDown, Clock, EllipsisVertical, Plus, RefreshCw } from "lucide-react";
import { resetDashboard } from "@/redux/widgetSlice";
import Dropdown from "./Dropdown";

const buttonStyle =
  "h-8 cursor-pointer rounded-md border border-slate-300 bg-white hover:border-navy hover:text-navy";

// Dashboard title and the buttons next to it.
export default function Toolbar({ onAddWidget }) {
  const dispatch = useDispatch();
  const [timeRange, setTimeRange] = useState("Last 2 days");

  function handleReset() {
    if (window.confirm("Reset the dashboard? Your added widgets will be deleted.")) {
      dispatch(resetDashboard());
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-sm font-semibold">CNAPP Dashboard</h1>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onAddWidget}
          className={`flex items-center gap-2 px-2.5 text-xs text-slate-700 ${buttonStyle}`}
        >
          Add Widget
          <Plus size={14} />
        </button>

        <button
          type="button"
          aria-label="Refresh page"
          onClick={() => window.location.reload()}
          className={`px-2 ${buttonStyle}`}
        >
          <RefreshCw size={13} />
        </button>

        <Dropdown
          label="More options"
          icon={<EllipsisVertical size={14} />}
          buttonStyle={`px-2 ${buttonStyle}`}
        >
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded-sm px-3 py-2 hover:bg-slate-100"
          >
            Reset dashboard
          </button>
        </Dropdown>

        {/* The JSON has no dates, so this only changes the selected label */}
        <div className="relative flex h-8 items-center rounded-md border border-navy bg-white text-navy">
          <Clock size={18} className="mx-1.5 fill-navy stroke-white" />
          <select
            aria-label="Time range"
            value={timeRange}
            onChange={(event) => setTimeRange(event.target.value)}
            className="h-full cursor-pointer appearance-none rounded-r-md border-l border-navy pr-7 pl-2 text-xs font-semibold"
          >
            <option>Last 2 days</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2" />
        </div>
      </div>
    </div>
  );
}
