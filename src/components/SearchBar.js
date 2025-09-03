import { useState } from "react";

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) onSearch(searchTerm.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="search">
      <input
        className="input"
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search city, state, ZIP, or landmark"
        aria-label="Search location"
      />
      <button type="submit" className="button">Search</button>
    </form>
  );
}
export default SearchBar;
