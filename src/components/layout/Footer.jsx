import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-[var(--color-surface)] px-5 py-[60px] pb-5 md:px-10 lg:px-20">
      <hr className="my-[50px] h-px border-0 bg-[var(--color-cart-border)]" />
      <div className="mx-auto flex w-full max-w-[90%] flex-wrap justify-between gap-[144px]">
        <div className="flex flex-col">
          <h3 className="mb-[50px] text-2xl font-bold">Funiro.</h3>
          <p className="max-w-[250px] leading-[1.8] text-[var(--color-text-footer)]">
            400 University Drive Suite 200 Coral Gables,
            <br />
            FL 33134 USA
          </p>
        </div>

        <div className="flex flex-col">
          <h4 className="mb-[55px] text-base font-normal text-[var(--color-text-footer)]">
            Links
          </h4>
          <ul className="m-0 list-none p-0">
            <li className="mb-[45px]">
              <Link className="text-[var(--color-black)] no-underline" to="/">
                Home
              </Link>
            </li>
            <li className="mb-[45px]">
              <Link
                className="text-[var(--color-black)] no-underline"
                to="/shop"
              >
                Shop
              </Link>
            </li>
            <li className="mb-[45px]">
              <Link
                className="text-[var(--color-black)] no-underline"
                to="/product/1"
              >
                About
              </Link>
            </li>
            <li className="mb-[45px]">
              <Link
                className="text-[var(--color-black)] no-underline"
                to="/cart"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="mb-[55px] text-base font-normal text-[var(--color-text-footer)]">
            Help
          </h4>
          <ul className="m-0 list-none p-0">
            <li className="mb-[45px]">
              <a className="text-[var(--color-black)] no-underline" href="#">
                Payment Options
              </a>
            </li>
            <li className="mb-[45px]">
              <a className="text-[var(--color-black)] no-underline" href="#">
                Returns
              </a>
            </li>
            <li className="mb-[45px]">
              <a className="text-[var(--color-black)] no-underline" href="#">
                Privacy Policies
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="mb-[55px] text-base font-normal text-[var(--color-text-footer)]">
            Newsletter
          </h4>
          <form className="flex items-center gap-[10px]">
            <input
              className="w-43.25 border-0 border-b border-[var(--color-black)] bg-transparent p-[3px] text-sm outline-none placeholder:text-[var(--color-text-footer)]"
              type="email"
              placeholder="Enter Your Email Address"
            />
            <button
              className="cursor-pointer border-0 border-b border-[var(--color-black)] bg-transparent px-[3px] py-[1px]"
              type="submit"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      <hr className="my-[50px] h-px border-0 bg-color-cart-border" />

      <p className="text-base">2023 Funiro. All rights reserved</p>
    </footer>
  );
}
