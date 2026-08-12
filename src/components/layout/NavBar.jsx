import { Link } from "react-router-dom";
import logo from "../../assets/images/common/logo.png";
import { DropdownMenuBasic } from "./DropdownMenuBasic";
import MobileSidebar from "./MobileSidebar";
import { useCart } from "@/hooks/useCart";

export default function NavBar({ setIsCartOpen }) {
  const { data: cartItems = [] } = useCart();
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  return (
    <nav className="flex w-full bg-surface px-10 py-5">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center font-secondary text-2xl font-bold">
          <Link className="flex items-center text-black no-underline" to="/">
            <img className="h-12.5 w-12.5" src={logo} alt="Furniro Logo" />
            Furniro
          </Link>
        </div>

        <div className="hidden font-primary flex-1 justify-center xl:flex lg:flex">
          <ul className="m-0 flex list-none items-center gap-19 p-0">
            <li>
              <Link
                className="text-base font-medium leading-6 text-black no-underline"
                to="/"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                className="text-base font-medium leading-6 text-black no-underline"
                to="/shop"
              >
                Shop
              </Link>
            </li>

            <li>
              <Link
                className="text-base font-medium leading-6 text-black no-underline"
                to="/product/1"
              >
                details
              </Link>
            </li>

            <li>
              <Link
                className="text-base font-medium leading-6 text-black no-underline"
                to="/cart"
              >
                Cart
              </Link>
            </li>
          </ul>
        </div>

        <div className="items-center gap-11.25 text-2xl text-black hidden md:flex lg:flex">
          <span className="icon-login" />
          <span className="icon-search" />
          <span className="icon-heart" />

          <div
            className="relative cursor-pointer"
            onClick={() => setIsCartOpen(true)}
          >
            <span className="icon-cart" />
            {cartCount > 0 && (
              <span className="absolute -right-2.5 -top-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </div>

          <div className="hidden lg:hidden md:flex sm:hidden">
            <DropdownMenuBasic />
          </div>
        </div>
        <div className="lg:hidden md:hidden sm:flex">
          <MobileSidebar cartCount={cartCount} setIsCartOpen={setIsCartOpen} />
        </div>
      </div>
    </nav>
  );
}
