import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

function Breadcrumb() {
  return (
    <div
      className="
        flex flex-wrap items-center
        justify-center
        
        
        bg-background-secondary
        
        min-h-25

        sm:px-8
        md:px-12
        md:justify-start
        lg:px-20
        xl:h-25
        xl:px-25
      "
    >
      <Link
        to="/"
        className="
          
          text-base
          font-normal
          text-text-footer
          hover:text-black
          md:text-base
        "
      >
        Home
      </Link>

      <ChevronRight
        size={16}
        className="mx-3 text-black"
      />

      <Link
        to="/shop"
        className="
          text-base
          px-5.25
          
          font-normal
          text-text-footer
          hover:text-black
          md:text-base
        "
      >
        Shop
      </Link>

      <ChevronRight
        size={16}
        className="mr-6 text-black"
      />

      <span
        className="
          
          h-5
          w-0.5
          bg-text-footer
          mx-6

          

          md:h-9.25
          md:mx-8
        "
      />

      <span
        className="
          
          text-base
          font-normal
          text-black
          md:text-base
        "
      >
        Asgaard sofa
      </span>
    </div>
  );
}

export default Breadcrumb;