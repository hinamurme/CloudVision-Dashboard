import { BellRing, ChevronRight, CircleUserRound } from "lucide-react";
import Dropdown from "./Dropdown";
import SearchBar from "./SearchBar";

export default function Header({ searchText, onSearchChange }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-white px-4 py-1.5 sm:px-7">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-500">Home</span>
        <ChevronRight size={12} className="text-slate-400" />
        <span className="font-semibold text-navy-dark">Dashboard V2</span>
      </div>

      {/* On mobile the search bar moves to its own line */}
      <div className="order-last w-full sm:order-none sm:w-2/5 lg:w-[29%]">
        <SearchBar searchText={searchText} onSearchChange={onSearchChange} />
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-600">
        <Dropdown
          label="Notifications"
          icon={<BellRing size={16} />}
          buttonStyle="p-1.5"
        >
          <p className="px-3 py-2">No new notifications</p>
        </Dropdown>
        <span className="flex items-center gap-1.5">
          <CircleUserRound size={18} />
          User
        </span>
      </div>
    </header>
  );
}
