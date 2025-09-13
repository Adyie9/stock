export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by symbol..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="px-3 py-2 border rounded w-full md:w-1/3"
    />
  );
}
