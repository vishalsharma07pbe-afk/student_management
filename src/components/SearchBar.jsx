import usePrevious from "../hooks/usePrevious";

function SearchBar({ search, debouncedSearch, setSearch, clearSearch }) {
    const previousSearch = usePrevious(debouncedSearch);

    return (
        <div className="search-box">
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search by name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button className="primary-button" type="button" onClick={clearSearch}>
                    Clear
                </button>
            </div>
            {previousSearch && previousSearch !== debouncedSearch && (
                <p className="search-note">Previous search: {previousSearch}</p>
            )}
        </div>
    );
}
export default SearchBar;
