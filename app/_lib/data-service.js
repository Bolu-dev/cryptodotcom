import { notFound } from "next/navigation";
import { supabase } from "./supabase";
// import { supabase } from "./supabase";

export default async function getCoins() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false",
    { next: { revalidate: 60 } }, // refresh every 60 seconds,
  );

  if (!res.ok) throw new Error("Failed to fetch data");
  const data = await res.json();
  return data;
}

export async function getCoin(id) {
  if (!id) notFound();
  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false`,
    { next: { revalidate: 60 } },
  );
  if (res.status === 429) {
    throw new Error(
      "Rate limit reached. Please wait a moment and try again., or go back to the HomePage",
    );
  }
  if (!res.ok) throw new Error("Could not fetch coin");
  return res.json();
}

export async function getFearAndGreed() {
  const res = await fetch("https://api.alternative.me/fng/?limit=1", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Could not fetch fear and greed index");
  return res.json();
}

// Get all wallets for a user
export async function getWallets(email) {
  const { data, error } = await supabase
    .from("wallets")
    .select("*")
    .eq("email", email)
    .order("created_at");

  if (error) throw new Error("Wallets could not be loaded");
  return data;
}

// Create a new wallet
export async function createWallet(newWallet) {
  const { data, error } = await supabase
    .from("wallets")
    .insert([newWallet])
    .select()
    .single();

  if (error) throw new Error("Wallet could not be created");
  return data;
}

// Delete a wallet
export async function deleteWallet(id) {
  const { error } = await supabase.from("wallets").delete().eq("id", id);

  if (error) throw new Error("Wallet could not be deleted");
}

export async function updateWallet(id, updatedFields) {
  const { data, error } = await supabase
    .from("wallets")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Wallet could not be updated");
  }
  return data;
}