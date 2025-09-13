import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { formatNumber, formatPercent } from "../utils/formatters";
import useRelativeTime from "../hooks/useRelativeTime";

export default function StockDrawer({ stock, onClose }) {
  // Call hook unconditionally
  const lastUpdatedText = useRelativeTime(stock?.lastUpdated ?? Date.now());

  if (!stock) return null;

  const chartData =
    stock.history?.length > 0
      ? stock.history.map((h, i) => ({
          point: h.time || i,
          value: h.price ?? h.value,
        }))
      : [];

  return (
    <div className="fixed top-0 right-0 w-96 h-full bg-white shadow-2xl p-6 overflow-y-auto z-50">
      {/* Close Button */}
      <button
        className="mb-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
        onClick={onClose}
      >
        Close
      </button>

      {/* Stock Info */}
      <h2 className="text-xl font-bold mb-2">{stock.name}</h2>
      <p>CM LTP: {formatNumber(stock.cmLTP)}</p>
      <p>Fut LTP: {formatNumber(stock.futLTP)}</p>
      <p
        className={`font-bold ${
          stock.change >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {formatPercent(stock.change)}
      </p>
      <p className="text-sm text-gray-500 mb-4">Updated: {lastUpdatedText}</p>

      {/* Price History Chart */}
      <div className="mt-4 h-64">
        {chartData.length === 0 ? (
          <div className="flex items-center justify-center h-full text-red-600 font-semibold">
            ⚠️ No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              {/* Gradient for the line fill */}
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>

              <XAxis dataKey="point" hide />
              <YAxis hide />
              <Tooltip
                formatter={(value) => formatNumber(value)}
                labelFormatter={(label) => `Time: ${label}`}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                fill="url(#lineGradient)"
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
