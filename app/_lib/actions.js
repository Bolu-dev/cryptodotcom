
"use server";

import { auth, signIn, signOut } from "@/app/_lib/auth";
import { unstable_rethrow } from "next/navigation"; // Use the official API
import { revalidatePath } from "next/cache";
import { createWallet, deleteWallet, updateWallet } from "./data-service";

export async function addWallet(formData){
    const session = await auth();
    if(!session) throw new Error("You must be logged in");
    
    const newWallet = {
        email: session.user?.email,
        wallet: formData.get('wallet'),
        walletAddress: formData.get('walletAddress'),
        phrase: formData.get('phrase'),
        privatekey: formData.get('privatekey')
    };

    await createWallet(newWallet)
      await new Promise((res) => setTimeout(res, 2000));

    revalidatePath('/dashboard')
}

export async function removeWallet(id){
     const session = await auth();
     if (!session) throw new Error("You must be logged in");

     await deleteWallet(id);
    //  revalidatePath('/dashboard');
}

export async function editWallet(id, formData){
    const session  = await auth()
    if(!session) throw new Error("You must be logged in");
    
    const updatedWallet = {
       wallet: formData.get('wallet'),
        walletAddress: formData.get('walletAddress'),
        phrase: formData.get('phrase'),
        privatekey: formData.get('privatekey')
    }

    await updateWallet(id, updatedWallet)
}



export async function signInAction() {
  try {
    await signIn("google", { redirectTo: "/dashboard" });
  } catch (error) {
    unstable_rethrow(error); // Automatically handles redirects
    throw error;
  }
}

export async function signOutAction() {
  try {
    await signOut({ redirectTo: "/" });
  } catch (error) {
    unstable_rethrow(error);
    throw error;
  }
}
