import Image from "next/image";
import Link from "next/link";

function CoinTable({coins}) {
    return (
      <div>
        <table className="w-full text-left">
          <thead className="bg-purple-dark/30 text-gray-400 text-sm uppercase">
            <tr>
              <th className="px-2 md:px-6 py-4">#</th>
              <th className="px-6 md:px-6 py-4">Coins </th>
              <th className="px-3 md:px-6 py-4">Price</th>
              <th className="px-3 md:px-6 py-4">24h %</th>
              <th className="px-6 py-4 hidden md:table-cell">MarketCap</th>
              <th className="px-6 py-4 hidden md:table-cell">Volume 24h</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-purple-dark/30">
            {coins.map((coin) => (
              <tr
                key={coin.id}
                className="hover:bg-purple-primary/10 transition-colors cursor-pointer"
              >
                <td className="px-1.5 md:px-6 py-4 text-gray-400">
                  {coin.market_cap_rank}
                </td>

                <td className="px-6 py-4">
                  <Link
                    href={`/coins/${coin.id}`}
                    className="flex items-center gap-3"
                  >
                    <Image
                      src={coin.image}
                      alt={coin.name}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <div>
                      <div className="font-semibold text-white">
                        {coin.name}
                      </div>
                      <div className="text-gray-400 text-sm uppercase">
                        {coin.symbol}
                      </div>
                    </div>
                  </Link>
                </td>

                <td className="px-3 md:px-6 py-4 text-white font-semibold">
                  ${coin.current_price.toLocaleString()}
                </td>

                <td
                  className={`px-3 md:px-6 py-4 font-semibold ${coin.price_change_percentage_24h > 0 ? "text-green-400" : "text-red-400"}`}
                >
                  {coin.price_change_percentage_24h > 0 ? "▲" : "▼"}
                  {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                </td>

                <td className="px-3 md:px-6 py-4 text-gray-300 hidden md:table-cell">
                  ${coin.market_cap.toLocaleString()}
                </td>

                <td className="px-3 md:px-6 py-4 text-gray-300 hidden md:table-cell">
                  ${coin.total_volume.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
}

export default CoinTable
