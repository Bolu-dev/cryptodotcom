import { auth } from "@/app/_lib/auth";
import { getWallets } from "@/app/_lib/data-service";
import WalletList from "@/app/_components/WalletList";
import AddWalletForm from "@/app/_components/AddWalletForm";
import SignoutButton from "../_components/SignoutButton";

export default async function Page() {
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0];
  const wallets = await getWallets(session.user.email);

  return (
    <div className="min-h-screen pt-32 px-8 max-w-7xl mx-auto">
     <div className="flex items-center justify-between  mb-2">
      <h1 className="text-2xl font-bold text-white mb-2">
        Welcome, 
        <span className="text-purple-light"> { firstName || "Trader"}</span>
      </h1>
      <SignoutButton/></div>
      <p className="text-gray-400 mb-10">
       Add and secure wallet here.🔐
      </p>

      {/* Wallets Section */}
      <div className="mb-10">
        <AddWalletForm />
        <h2 className="text-xl font-bold text-gray-400 mb-6">My wallets</h2>
        <WalletList wallets={wallets} />
      </div>
    </div>
  );
}
