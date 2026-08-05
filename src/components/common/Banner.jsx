import banner from "../../assets/images/common/banner.png";
import logo from "../../assets/images/common/logo.png";
import { Link } from "react-router-dom";

export default function Banner({ isCartPage = false }) {
  return (
    <section className="relative h-[316px] w-full overflow-hidden font-primary">
      <div className="relative h-full w-full">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src={banner}
          alt="shop banner"
        />

        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-[10px]">
          {isCartPage ? (
            <>
              <img
                className="block h-auto w-[77px]"
                src={logo}
                alt="Furniro Logo"
              />
            </>
          ) : (
            <></>
          )}
          <h2 className="m-0 text-5xl font-medium text-black">
            {isCartPage ? "cart" : "shop"}
          </h2>

          <div className="flex items-center gap-[10px] text-base font-medium text-black">
            <Link className="text-black no-underline" to="/">
              Home
            </Link>
            <span className="icon-chevron-right"></span>
            <p className="m-0 text-black">shop</p>
          </div>
        </div>
      </div>
    </section>
  );
}
