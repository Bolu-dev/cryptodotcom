"use client";

import { useRouter } from "next/navigation";
import { signOutAction } from "../_lib/actions";
import toast from "react-hot-toast";

function SignoutButton() {
  const router = useRouter();

  async function handleSignOut() {
    toast.success("Sign Out Succesful!✅");
    await new Promise((res) => setTimeout(res, 2000)); // wait 2 second
    await signOutAction();
    router.push("/login");
  }

  return (
    <button
      className="border border-red-500/50 text-red-400 hover:bg-red-500/10 px-6 py-2 rounded-full font-semibold transition-colors text-sm"
      onClick={handleSignOut}
    >
      Sign Out
    </button>
  );
}

export default SignoutButton;
