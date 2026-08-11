import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full font-primary bg-surface px-5 py-15 pb-5 md:px-10 lg:px-20">
      <hr className="my-12.5 h-px border-0 bg-cart-border" />
      <div className="mx-auto flex w-full max-w-[90%] flex-wrap justify-between gap- 36">
        <div className="flex flex-col">
          <h3 className="mb-12.5 text-2xl font-bold">Funiro.</h3>
          <p className="max-w-62.5 leading-0.45 text-text-footer">
            400 University Drive Suite 200 Coral Gables,
            <br />
            FL 33134 USA
          </p>
        </div>

        <div className="flex flex-col">
          <h4 className="mb-13.75 text-base font-normal text-text-footer">
            Links
          </h4>
          <ul className="m-0 list-none p-0">
            <li className="mb-11.25">
              <Link
                className="text-black no-underline"
                to="/"
                onClick={() => window.scrollTo(0, 0)}
              >
                Home
              </Link>
            </li>
            <li className="mb-11.25">
              <Link
                className="text-black no-underline"
                to="/shop"
                onClick={() => window.scrollTo(0, 0)}
              >
                Shop
              </Link>
            </li>
            <li className="mb-11.25">
              <Link
                className="text-black no-underline"
                to="/product/1"
                onClick={() => window.scrollTo(0, 0)}
              >
                About
              </Link>
            </li>
            <li className="mb-11.25">
              <Link
                className="text-black no-underline"
                to="/cart"
                onClick={() => window.scrollTo(0, 0)}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="mb-13.75 text-base font-medium text-text-footer">
            Help
          </h4>
          <ul className="m-0 list-none p-0">
            <li className="mb-11.25">
              <a className="text-black no-underline" href="#">
                Payment Options
              </a>
            </li>
            <li className="mb-11.25">
              <a className="text-black no-underline" href="#">
                Returns
              </a>
            </li>
            <li className="mb-11.25">
              <a className="text-black no-underline" href="#">
                Privacy Policies
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="mb-13.75 text-base font-medium text-text-footer">
            Newsletter
          </h4>
          <form className="flex items-center gap-2.5">
            <input
              className="w-43.25 border-0 border-b border-black bg-transparent p-0.75 text-sm outline-none placeholder:text-text-footer"
              type="email"
              placeholder="Enter Your Email Address"
            />
            <button
              className="cursor-pointer border-0 border-b border-black bg-transparent px-0.75 py-px"
              type="submit"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      <hr className="my-12.5 h-px  border-0 bg-cart-border" />

      <p className="flex  justify-center text-base lg:justify-start">
        2023 Funiro. All rights reserved
      </p>
    </footer>
  );
}
