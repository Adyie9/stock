import { formatNumber, formatPercent } from "../utils/formatters";
import useRelativeTime from "../hooks/useRelativeTime";

export default function StockCard({ stock, isViewA, toggleView, onClick }) {
  return (
    <div
      className="p-4 border rounded shadow bg-white flex flex-col cursor-pointer hover:shadow-lg transition"
      onClick={onClick}
    >
      <h2 className="text-lg font-semibold">{stock.name}</h2>

      {isViewA ? (
        <p>View A: Fut LTP – CM LTP = {(stock.futLTP - stock.cmLTP).toFixed(2)}</p>
      ) : (
        <p>View B: CM LTP – Fut LTP = {(stock.cmLTP - stock.futLTP).toFixed(2)}</p>
      )}

      <p>CM LTP: {formatNumber(stock.cmLTP)}</p>
      <p>Fut LTP: {formatNumber(stock.futLTP)}</p>
      <p
        className={`font-bold ${
          stock.change >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {formatPercent(stock.change)}
      </p>
      <p className="text-sm text-gray-500">
        Updated: {useRelativeTime(stock.lastUpdated)}
      </p>

      <button
        className="mt-2 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
        onClick={(e) => {
          e.stopPropagation();
          toggleView();
        }}
      >
        Toggle View
      </button>
    </div>
  );
}
