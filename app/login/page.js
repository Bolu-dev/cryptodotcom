import SignInButton from "../_components/SignInBtn";

export const metadata = {
  title: "Login",
};

export default function page() {
  return (
    <div className="min-h-screen flex flex-col gap-10 justify-center bg-[#0a0a0f] items-center">
      <h2 className="text-2xl font-bold text-white ">
        Welcome to Crypto<span className="text-purple-light">Dot.com</span>
      </h2>
      <p className="text-gray-400 text-center mt-4 max-w-sm">
        Sign in to access your personal dashboard and manage your crypto
        portfolio
      </p>
      <SignInButton />
    </div>
  );
}


