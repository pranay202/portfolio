import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { RiCloseLine } from "react-icons/ri";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter" && query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleClear = () => {
    setQuery("");
  };

  return (
    <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-3xl mx-auto pb-2">
      <div className="flex items-center bg-[#f9f7f5] p-1 xl:p-2 rounded-lg shadow-lg border border-[#b87253]">
        <FaSearch className="text-[#b87253] text-lg xl:text-xl" />
        <input
          type="text"
          placeholder="Search for jewelry..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearch}
          className="w-full px-4 py-0 bg-transparent text-[#232222] focus:outline-none focus:ring-0 cursive-font"
        />
        {query && (
          <RiCloseLine
            onClick={handleClear}
            className="text-[#b87253] text-xl cursor-pointer"
          />
        )}
      </div>
    </div>
  );
};

export default SearchBar;
