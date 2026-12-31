import { ChevronRight } from "lucide-react";
import SearchBar from "./SearchBar";

export default function Header({ searchText, onSearchChange }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex shrink-0 items-center gap-2 text-sm">
          <span className="text-slate-500">Home</span>
          <ChevronRight size={14} className="text-slate-400" />
          <span className="font-semibold text-navy">Dashboard V2</span>
        </div>

        <SearchBar searchText={searchText} onSearchChange={onSearchChange} />
      </div>
    </header>
  );
}
