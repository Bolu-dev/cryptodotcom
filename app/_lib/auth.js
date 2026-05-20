import NextAuth from "next-auth";
// import Google from "@auth/core/providers/google";
import Google from "next-auth/providers/google";

const authConfig = {
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  // 1. Explicitly add the secret here
  secret: process.env.AUTH_SECRET || "temporary_secret_for_debugging_only",
  trustHost: true,
  pages: {
    signIn: "/login",
  },
  // 2. Optional: Add callbacks to ensure the session is handled

  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) return isLoggedIn;
      return true;
    },
  },
};

// export const { auth, signIn, signOut, handlers } = NextAuth(authConfig);

const result = NextAuth(authConfig);
console.log("DEBUG - Google ID exists:", !!process.env.AUTH_GOOGLE_ID);
console.log("Auth initialized:", !!result.signIn); // Should be true
export const { auth, signIn, signOut, handlers } = result;

export const GET = handlers?.GET;
export const POST = handlers?.POST;

// export const { GET, POST } = handlers;
