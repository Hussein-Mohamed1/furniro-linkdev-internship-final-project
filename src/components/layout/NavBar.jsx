import { Link } from "react-router-dom";
import logo from "../../assets/images/common/logo.png";
import { DropdownMenuBasic } from "./DropdownMenuBasic";

export default function NavBar() {
  return (
    <nav className="flex w-full bg-surface px-10 py-5">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center font-secondary text-2xl font-bold">
          <Link className="flex items-center text-black no-underline" to="/">
            <img className="h-[50px] w-[50px]" src={logo} alt="Furniro Logo" />
            Furniro
          </Link>
        </div>

        <div className="hidden md:flex-1 justify-center md:flex">
          <ul className="m-0 flex list-none items-center gap-19 p-0">
            <li>
              <Link
                className="text-base font-medium leading-[24px] text-black no-underline"
                to="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className="text-base font-medium leading-[24px] text-[var(--color-black)] no-underline"
                to="/shop"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                className="text-base font-medium leading-[24px] text-[var(--color-black)] no-underline"
                to="/product/1"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                className="text-base font-medium leading-[24px] text-[var(--color-black)] no-underline"
                to="/cart"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:hidden">
          <DropdownMenuBasic />
        </div>

        <div className="flex items-center gap-11.25 text-2xl text-[var(--color-black)]">
          <span className="icon-login" />
          <span className="icon-search" />
          <span className="icon-heart" />
          <div className="relative cursor-pointer">
            <span className="icon-cart" />
            <span className="pointer-events-none absolute -right-[10px] -top-[8px] flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--color-primary)] text-[11px] font-semibold text-[var(--color-white)] opacity-0 visibility-hidden transition-opacity duration-200">
              0
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
