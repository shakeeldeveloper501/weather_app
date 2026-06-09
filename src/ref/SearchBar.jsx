import { MapPin, Search, X } from "lucide-react";
import React, { useState } from "react";

function SearchBar({ onSearch, onLocationSearch, loading }) {

const [query, setQuery] = useState('')
const [suggestion, setSuggestions] = useState([])
const [showSuggestion, setShowSuggestions] = useState(false)
const [searchLoading, setSearchLoading] = useState(false)

  return (
    <div className="w-full max-w-2xl relative">
      <form>
        <div className="flex items-center gap-2">
          <div className="relative w-full flex">
          <input
            placeholder="Search for any city worlwide......"
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/80  text-gray-800  placeholder:text-gray-500 focus:ring-2 focus:ring-white outline-none"
          />
          <button className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-600 hover:text-blue-800 transition-all p-1 hover:bg-gray-300 rounded-lg">
            <X className="w-4 h-4"/>
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-blue-800 transition-all p-1 hover:bg-gray-300 rounded-lg">
            <MapPin className="w-4 h-4"/>
          </button>
          </div>

          <button className="px-5 py-3 rounded-xl bg-white text-blue-600 font-semibold hover:scale-105 transition">
            <Search size={18} />
          </button>
        </div>
      </form>
      <div className="z-50 absolute top-full left-0 right-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 text-center text-gray-100">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-white/30 border-t-white mx-auto"></div>
          <p>Search Cities.....</p>
        </div>
        <button className="w-full px-6 py-4 text-left hover:bg-white/10 transition-all duration-200 flex items-center justify-between group border-b border-white/10 last:border-b-0">
          <div className="font-medium text-white group-hover:text-white/90">
            City Name
            <span>, City State</span>
          </div>
          <div className="text-sm text-white/60">Country</div>
          <Search className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-all" />
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
