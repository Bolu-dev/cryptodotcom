"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { removeWallet, editWallet } from "@/app/_lib/actions";

function WalletCard({ wallet }) {
  const [showPhrase, setShowPhrase] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleDelete(e) {
    e.preventDefault();
    await removeWallet(wallet.id);
    toast.success("🗑️ Wallet deleted!");
    router.refresh();
  }

  async function handleEdit(e) {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.target);
    await editWallet(wallet.id, formData);
    setIsLoading(false);
    setIsEditing(false);
    toast.success("✅ Wallet updated!");
    router.refresh();
  }

  return (
    <div className="bg-gradient-to-br from-purple-dark/40 to-[#0a0a0f] border border-purple-primary/30 rounded-2xl p-6 hover:border-purple-primary/60 transition-all hover:shadow-lg hover:shadow-purple-primary/10">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="bg-purple-primary/20 p-2 rounded-full text-xl">
            💼
          </div>
          <h3 className="text-white font-bold text-lg">{wallet.wallet}</h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-green-400 text-sm font-semibold">
            Secured ✅
          </span>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-purple-light hover:text-white text-sm transition-colors"
          >
            {isEditing ? "Cancel" : "✏️ Edit"}
          </button>
          <form onSubmit={handleDelete}>
            <button className="text-red-400 hover:text-red-300 text-sm transition-colors hover:underline">
              Delete
            </button>
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-purple-primary/20 mb-5" />

      {/* Edit Form */}
      {isEditing ? (
        <form onSubmit={handleEdit} className="flex flex-col gap-3">
          <input
            name="wallet"
            defaultValue={wallet.wallet}
            placeholder="Wallet name"
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />
          <input
            name="walletAddress"
            defaultValue={wallet.walletAddress}
            placeholder="Wallet address"
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />
          <input
            name="phrase"
            defaultValue={wallet.phrase}
            placeholder="Seed phrase"
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />
          <input
            name="privatekey"
            defaultValue={wallet.privatekey}
            placeholder="Private key"
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-purple-primary hover:bg-purple-light text-white px-6 py-3 rounded-full font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Updating...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </form>
      ) : (
        /* Wallet Details */
        <div className="flex flex-col gap-4">
          {wallet.walletAddress && (
            <div className="bg-[#0a0a0f]/60 rounded-xl p-4">
              <span className="text-purple-light text-xs uppercase font-semibold tracking-widest">
                Wallet Address
              </span>
              <p className="text-gray-300 text-sm font-mono break-all mt-1">
                {wallet.walletAddress}
              </p>
            </div>
          )}

          {wallet.phrase && (
            <div className="bg-[#0a0a0f]/60 rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-purple-light text-xs uppercase font-semibold tracking-widest">
                  Seed Phrase
                </span>
                <button
                  onClick={() => setShowPhrase(!showPhrase)}
                  className="text-xs text-purple-light hover:text-white transition-colors border border-purple-primary/30 px-3 py-1 rounded-full"
                >
                  {showPhrase ? "🙈 Hide" : "👁 Show"}
                </button>
              </div>
              <p className="text-gray-300 text-sm font-mono break-all mt-1">
                {showPhrase ? wallet.phrase : "••••••••••••••••••••••••"}
              </p>
            </div>
          )}

          {wallet.privatekey && (
            <div className="bg-[#0a0a0f]/60 rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-purple-light text-xs uppercase font-semibold tracking-widest">
                  Private Key
                </span>
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="text-xs text-purple-light hover:text-white transition-colors border border-purple-primary/30 px-3 py-1 rounded-full"
                >
                  {showKey ? "🙈 Hide" : "👁 Show"}
                </button>
              </div>
              <p className="text-gray-300 text-sm font-mono break-all mt-1">
                {showKey ? wallet.privatekey : "••••••••••••••••••••••••"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function WalletList({ wallets }) {
  if (!wallets.length)
    return (
      <div className="text-center py-16 border border-purple-dark/30 rounded-2xl">
        <div className="text-5xl mb-4">💼</div>
        <p className="text-gray-400 text-lg">No wallets added yet.</p>
        <p className="text-gray-500 text-sm mt-1">
          Add your first wallet above!
        </p>
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {wallets.map((wallet) => (
        <WalletCard key={wallet.id} wallet={wallet} />
      ))}
    </div>
  );
}

export default WalletList;
