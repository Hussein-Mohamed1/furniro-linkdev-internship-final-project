import { Link } from "react-router-dom";
import banner from '../../assets/images/common/banner.png';
import logo from '../../assets/images/common/logo.png';

export default function CartBanner() {
    return (
        <section className="relative h-[316px] w-full overflow-hidden">
            <div className="relative h-full w-full">
                <img
                    className="absolute inset-0 h-full w-full object-cover"
                    src={banner}
                    alt="Cart banner"
                />

                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-[10px]">
                    <img
                        className="mb-[10px] block h-auto w-[77px]"
                        src={logo}
                        alt="Furniro Logo"
                    />
                    <h2 className="m-0 text-[48px] font-medium text-black">cart</h2>

                    <div className="flex items-center gap-[10px] text-base font-medium text-black">
                        <Link className="text-black no-underline" to="/">
                            Home
                        </Link>
                        <span className="icon-chevron-right"></span>
                        <p className="m-0 text-black">cart</p>
                    </div>
                </div>
            </div>
        </section>
    );
}