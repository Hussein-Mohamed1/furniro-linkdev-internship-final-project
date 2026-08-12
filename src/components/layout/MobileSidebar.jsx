import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/common/logo.png";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
} from "@/components/ui/sheet";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/product/1", label: "details" },
  { to: "/cart", label: "Cart" },
];

export default function MobileSidebar({ cartCount, setIsCartOpen }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="flex items-center justify-center rounded-lg border-none bg-transparent p-2 text-xl text-heading lg:hidden">
        <span className="icon-menu">☰</span>
      </SheetTrigger>

      <SheetContent
        side="top"
        className="flex flex-col bg-white"
        showCloseButton={true}
      >
        {/* Logo */}
        <SheetHeader className="items-center border-b border-product-separator pb-6 pt-2">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-1 font-secondary text-2xl font-bold text-heading no-underline"
          >
            <img className="h-10 w-10" src={logo} alt="Furniro Logo" />
            Furniro
          </Link>
        </SheetHeader>

        {/* Nav links */}
        <nav className="flex flex-1 flex-col items-center gap-1 px-4 py-4">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`w-full rounded-xl px-4 py-3 text-center font-primary text-base font-medium transition-colors no-underline ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-heading hover:bg-primary/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <SheetFooter className="gap-3 border-t border-product-separator pt-4">
          {/* Icon row */}
          <div className="flex items-center justify-center gap-8 text-xl text-heading">
            <span className="icon-search cursor-pointer transition-colors hover:text-primary" />
            <span className="icon-heart cursor-pointer transition-colors hover:text-primary" />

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
          </div>

          {/* Login button */}
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl border border-product-separator bg-transparent px-6 py-2.5 font-primary text-sm font-medium text-heading no-underline transition-colors hover:bg-background-secondary"
          >
            <span className="icon-login text-lg" />
            Login
          </Link>

          {/* CTA */}
          <Link
            to="/shop"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 font-primary text-sm font-semibold text-white no-underline transition-colors hover:bg-primary/85"
          >
            Shop Now
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
