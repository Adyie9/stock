export default function SortMenu({ sortBy, setSortBy }) {
  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="px-3 py-2 border rounded"
    >
      <option value="">Sort by</option>
      <option value="change-asc">% Change ↑</option>
      <option value="change-desc">% Change ↓</option>
      <option value="cmLTP-asc">CM LTP ↑</option>
      <option value="cmLTP-desc">CM LTP ↓</option>
      <option value="futLTP-asc">Fut LTP ↑</option>
      <option value="futLTP-desc">Fut LTP ↓</option>
    </select>
  );
}
