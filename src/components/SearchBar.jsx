import { Search } from "lucide-react";

export default function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="relative w-full">
      <Search
        size={14}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sky-700"
      />
      <input
        type="search"
        aria-label="Search widgets by name"
        placeholder="Search anything..."
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
        className="w-full rounded-sm border border-sky-200 bg-page py-1.5 pl-8 pr-3 text-base outline-none placeholder:text-slate-500 focus:border-navy sm:text-xs"
      />
    </div>
  );
}
