import CoinTable from "../_components/CoinTable";
import getCoins from "../_lib/data-service";

export const metadata = {
  title: "Coins",
};

async function page() {
  const coins = await getCoins();
  console.log(coins);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-30 px-8">
      <h1 className="text-2xl font-bold text-white mb-8">
        Top Trending <span className="text-purple-light">cryptocurrencies</span> today🔥
      </h1>
      <CoinTable coins={coins} />
    </div>
  );
}

export default page;
