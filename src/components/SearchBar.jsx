import { MapPin, Search, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { searchCities } from "../services/weatherAPI";

function SearchBar({ onSearch, onLocationSearch, loading }) {
  const [query, setQuery] = useState("");
  const [suggestion, setSuggestions] = useState([]);
  const [showSuggestion, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const searchRef = useRef();

  useEffect(() => {
    const handleClickOutSide = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutSide);
    return () => document.removeEventListener("mousedown", handleClickOutSide);
  }, []);

  useEffect(() => {
    const searchTimeOut = setTimeout(async () => {
      if (query.length > 2) {
        setSearchLoading(true);
        try {
          const result = await searchCities(query);
          setSuggestions(result);
          setShowSuggestions(true);
        } catch (eror) {
          console.error("Search Failed:", eror);
        } finally {
          setSearchLoading(false);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 3000);
    return () => clearTimeout(searchTimeOut);
  }, [query]);

  const handleSubmi = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery("");
      setShowSuggestions(false);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSuggestionsClick = (city) => {
    const cityName = city.name ? `${city.name}, ${city.state}` : city.name;
    onSearch(cityName);
    setQuery("");
    setShowSuggestions(false);
  };

  return (
    <div className="w-full max-w-3xl  " ref={searchRef}>
      <form onSubmit={handleSubmi}>
        <div className="relative flex  items-center gap-2 group">
          <div className="relative w-full flex">
            <input
              placeholder="Search for any city worlwide......"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="relative flex-1 px-4 py-2.5 rounded-xl bg-white/80  text-gray-800  placeholder:text-gray-500 focus:ring-2 focus:ring-white outline-none"
            />

            {showSuggestion && (suggestion.length > 0 || searchLoading) && (
              <div className=" mt-0.5 absolute z-100   top-full left-0 right-0 bg-white text-gray-700 backdrop-blur-lg border border-gray-400 rounded-2xl shadow-2xl overflow-hidden">
                {searchLoading ? (
                  <div className="p-6 text-center text-gray-700">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-white/30 border-t-white mx-auto"></div>
                    <p>Search Cities.....</p>
                  </div>
                ) : (
                  suggestion.map((city, index) => {
                    return (
                      <button
                        className="w-full px-6 py-4 text-left text-gray-700 hover:bg-gray-200 transition-all duration-200 flex items-center justify-between group border-b border-gray-300 last:border-b-0"
                        key={`${city.name} -${city.country}-${index}`}
                        onClick={() => handleSuggestionsClick(city)}
                      >
                        <div>
                          <div className="font-medium text-gray-700 group-hover:text-gray-900">
                            {city.name}
                            {city.state && <span>, {city.state}</span>}
                          </div>
                          <div className="text-sm text-gray-500">
                            {city.country}
                          </div>
                        </div>
                        <Search className="w-4 h-4 text-gray-500 group-hover:text-gray-700 transition-all" />
                      </button>
                    );
                  })
                )}
              </div>
            )}
            {query && (
              <button
                className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-600 hover:text-blue-800 transition-all p-1 hover:bg-gray-300 rounded-lg"
                onClick={clearSearch}
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-blue-800 transition-all p-1 hover:bg-gray-300 rounded-lg"
              onClick={onLocationSearch}
              disabled={loading}
            >
              <MapPin className="w-4 h-4" />
            </button>
          </div>

          <button className="px-5 py-3 rounded-xl bg-white text-blue-600 font-semibold hover:scale-105 transition">
            <Search size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}

export default SearchBar;
