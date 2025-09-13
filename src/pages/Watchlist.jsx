import { useEffect, useState } from "react";
import { fetchDummyData } from "../api/fetchDummyData";
import SearchBar from "../components/SearchBar";
import SortMenu from "../components/SortMenu";
import StockCard from "../components/StockCard";
import StockDrawer from "../components/StockDrawer";
import SkeletonCard from "../components/SkeletonCard";
import ErrorState from "../components/ErrorState";
import "../styles/watchlist.css";


export default function Watchlist() {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [viewStates, setViewStates] = useState({}); // ✅ manage toggle state separately

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(false);
      const data = await fetchDummyData();
      setStocks(data);

      // reset view states when refreshing
      const initialViews = {};
      data.forEach((s) => (initialViews[s.name] = true));
      setViewStates(initialViews);
    } catch (err) {
      console.error("Error fetching stocks:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleView = (stockName) => {
    setViewStates((prev) => ({
      ...prev,
      [stockName]: !prev[stockName],
    }));
  };

  // search + sort
  const filteredStocks = stocks
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (!sortBy) return 0;
      const [field, order] = sortBy.split("-");
      const valA = parseFloat(a[field]);
      const valB = parseFloat(b[field]);
      return order === "asc" ? valA - valB : valB - valA;
    });

  return (
    <div id="watchlist" className="p-6">
      <h1 className="text-2xl font-bold mb-4">📈 Stock Watchlist</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
        <SearchBar search={search} setSearch={setSearch} />
        <SortMenu sortBy={sortBy} setSortBy={setSortBy} />
        <button
          onClick={fetchData}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Refresh 🔄
        </button>
      </div>

      {/* Main Grid */}
      {loading ? (
        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : error ? (
        <ErrorState onRetry={fetchData} />
      ) : filteredStocks.length === 0 ? (
        <p className="text-gray-500 text-center mt-6">
          No stocks match your search.
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filteredStocks.map((stock) => (
            <StockCard
              key={stock.name}
              stock={stock}
              isViewA={!!viewStates[stock.name]}
              toggleView={() => toggleView(stock.name)}
              onClick={() => setSelectedStock(stock)}
            />
          ))}
        </div>
      )}

      {/* Drawer */}
      {selectedStock && (
        <StockDrawer
          selectedStock={selectedStock}
          setSelectedStock={setSelectedStock}
        />
      )}
    </div>
  );
}
