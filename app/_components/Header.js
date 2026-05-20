import Logo from "./Logo";
import Navigation from "./Navigation";

// function Header() {
//   return (
//     <header className=" z-50 border-b-2 backdrop-blur-sm  border-purple-dark px-8 py-5">
//       <div className="flex justify-between items-center max-w-7xl mx-auto">
//         <Logo />
//         <Navigation />
//       </div>
//     </header>
//   );
// }

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 py-4 bg-[#0a0a0f]/60 backdrop-blur-md border-b border-purple-dark/50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
