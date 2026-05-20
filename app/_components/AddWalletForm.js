"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { addWallet } from "@/app/_lib/actions";

function AddWalletForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);
    await addWallet(formData);

    setIsLoading(false);
    setIsOpen(false);
    toast.success("🔒 Wallet Secured!");
    router.refresh();
  }

  return (
    <div className="mb-6">
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-primary hover:bg-purple-light text-white px-6 py-3 rounded-full font-semibold transition-colors mb-4"
      >
        {isOpen ? "✕ Cancel" : "+ Add Wallet"}
      </button>

      {/* Form */}
      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-purple-dark/20 border border-purple-dark/50 rounded-xl p-6 flex flex-col gap-4"
        >
          <input
            name="wallet"
            placeholder="Wallet name (e.g My Bitcoin Wallet)"
            required
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />
          <input
            name="walletAddress"
            placeholder="Wallet address"
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />
          <input
            name="phrase"
            placeholder="Seed phrase (optional)"
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />
          <input
            name="privatekey"
            placeholder="Private key (optional)"
            className="bg-[#0a0a0f] border border-purple-dark/50 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-primary"
          />

          <button
            type="submit"
            disabled={isLoading}
            className="bg-purple-primary hover:bg-purple-light text-white px-6 py-3 rounded-full font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Securing wallet...
              </>
            ) : (
              "Save Wallet"
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export default AddWalletForm;
