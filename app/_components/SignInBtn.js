// import { signInAction } from "../_lib/actions";

import { signInAction } from "../_lib/actions";

function SignInButton() {
  return (
    <form action={signInAction}>
      <button className="flex items-center gap-4 text-lg border border-purple-primary px-6 bg-purple-primary/20 hover:bg-purple-primary transition-colors py-4 rounded-full mt-4 font-medium text-white">
        <img
          src="https://authjs.dev/img/providers/google.svg"
          alt="Google logo"
          height="24"
          width="24"
        />
        <span>Continue with Google</span>
      </button>
    </form>
  );
}

export default SignInButton;
