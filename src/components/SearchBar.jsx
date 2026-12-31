import { Search } from "lucide-react";

export default function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="relative w-full sm:max-w-md">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
      />
      <input
        type="search"
        aria-label="Search widgets by name"
        placeholder="Search widgets..."
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
        className="w-full rounded-md border border-slate-300 bg-page py-2 pl-9 pr-3 text-base outline-none placeholder:text-slate-500 focus:border-navy sm:text-sm"
      />
    </div>
  );
}
