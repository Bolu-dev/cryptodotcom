import { getCoin, getFearAndGreed } from "@/app/_lib/data-service";
import Image from "next/image";
import Link from "next/link";

export default async function page({ params }) {
  // 1. Unwrapping the params promise
  const resolvedParams = await params;
  const { coinsId } = resolvedParams;

  const coin = await getCoin(coinsId);
  const fearGreed = await getFearAndGreed();

  const {
    name,
    symbol,
    image,
    description,
    market_data: {
      current_price: { usd: price },
      price_change_percentage_24h: priceChange24h,
      market_cap: { usd: marketCap },
      total_volume: { usd: volume },
      circulating_supply: supply,
      ath: { usd: ath },
      atl: { usd: atl },
    },
  } = coin;

  const fearGreedValue = fearGreed.data[0].value;
  const fearGreedLabel = fearGreed.data[0].value_classification;

return (
  <div className="min-h-screen bg-[#0a0a0f] pt-28 px-8 max-w-5xl mx-auto pb-20">
    {/* Back button */}
    <Link
      href="/coins"
      className="flex items-center gap-2 text-gray-400 hover:text-purple-light transition-colors mb-8"
    >
      ← Back to coins
    </Link>

    {/* Coin header */}
    <div className="flex items-center gap-4 mb-10">
      <Image
        src={image.large}
        alt={name}
        width={64}
        height={64}
        className="rounded-full"
      />
      <div>
        <h1 className="text-3xl font-extrabold text-white">
          {name}
          <span className="text-gray-400 text-xl uppercase">({symbol})</span>
        </h1>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-2xl font-bold text-white">
            ${price.toLocaleString()}
          </span>
          <span
            className={`font-semibold ${priceChange24h > 0 ? "text-green-400" : "text-red-400"}`}
          >
            {priceChange24h > 0 ? "▲" : "▼"}
            {Math.abs(priceChange24h).toFixed(2)}%
          </span>
        </div>
      </div>
    </div>

    {/* Stats Cards */}
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
      {[
        { label: "Market Cap", value: `$${marketCap.toLocaleString()}` },
        { label: "24h Volume", value: `$${volume.toLocaleString()}` },
        {
          label: "Circulating Supply",
          value: `${supply.toLocaleString()} ${symbol.toUpperCase()}`,
        },
        { label: "All Time High", value: `$${ath.toLocaleString()}` },
        { label: "All Time Low", value: `$${atl.toLocaleString()}` },
        {
          label: "24h Change",
          value: `${priceChange24h.toFixed(2)}%`,
          isChange: true,
        },
      ].map((stat) => (
        <div
          key={stat.label}
          className="bg-purple-dark/20 border border-purple-dark/50 rounded-xl p-5 hover:border-purple-primary/50 transition-colors"
        >
          <div className="text-gray-400 text-sm mb-2">{stat.label}</div>
          <div
            className={`text-lg font-bold ${stat.isChange ? (priceChange24h > 0 ? "text-green-400" : "text-red-400") : "text-white"}`}
          >
            {stat.value}
          </div>
        </div>
      ))}
    </div>

    {/* Sentiment Section */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
      {/* Fear & Greed */}
      <div className="bg-purple-dark/20 border border-purple-dark/50 rounded-xl p-6">
        <h3 className="text-gray-400 text-sm uppercase mb-4">
          Market Fear & Greed Index
        </h3>
        <div className="flex items-center gap-4">
          <div
            className={`text-5xl font-extrabold ${
              Number(fearGreedValue) >= 60
                ? "text-green-400"
                : Number(fearGreedValue) >= 40
                  ? "text-yellow-400"
                  : "text-red-400"
            }`}
          >
            {fearGreedValue}
          </div>
          <div>
            <div className="text-white font-bold text-xl">{fearGreedLabel}</div>
            <div className="text-gray-400 text-sm">out of 100</div>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-4 h-2 bg-gray-800 rounded-full">
          <div
            className={`h-2 rounded-full ${
              Number(fearGreedValue) >= 60
                ? "bg-green-400"
                : Number(fearGreedValue) >= 40
                  ? "bg-yellow-400"
                  : "bg-red-400"
            }`}
            style={{ width: `${fearGreedValue}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Fear</span>
          <span>Greed</span>
        </div>
      </div>

      {/* Sentiment Indicator */}
      <div className="bg-purple-dark/20 border border-purple-dark/50 rounded-xl p-6">
        <h3 className="text-gray-400 text-sm uppercase mb-4">Price Momentum</h3>
        <div
          className={`text-2xl font-bold mb-2 ${
            priceChange24h > 5
              ? "text-green-400"
              : priceChange24h > 0
                ? "text-green-300"
                : priceChange24h > -5
                  ? "text-red-300"
                  : "text-red-400"
          }`}
        >
          {priceChange24h > 5
            ? "🟢 Strong Bullish"
            : priceChange24h > 0
              ? "🟡 Slightly Bullish"
              : priceChange24h > -5
                ? "🟠 Slightly Bearish"
                : "🔴 Strong Bearish"}
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          {priceChange24h > 5
            ? `${name} is showing strong upward momentum in the last 24 hours. Buyers are in control.`
            : priceChange24h > 0
              ? `${name} is slightly up in the last 24 hours. Market is cautiously positive.`
              : priceChange24h > -5
                ? `${name} is slightly down in the last 24 hours. Some selling pressure is present.`
                : `${name} is under significant selling pressure in the last 24 hours. Bears are in control.`}
        </p>
      </div>
    </div>

    {/* About */}
    {description.en && (
      <div className="bg-purple-dark/20 border border-purple-dark/50 rounded-xl p-6 mb-10">
        <h3 className="text-white font-bold text-xl mb-4">About {name}</h3>
        <p
          className="text-gray-400 leading-relaxed line-clamp-6"
          dangerouslySetInnerHTML={{ __html: description.en }}
        />
      </div>
    )}
  </div>
);
}
