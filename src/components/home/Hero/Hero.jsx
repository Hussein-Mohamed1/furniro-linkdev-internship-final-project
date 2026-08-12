import { Link } from "react-router-dom";
import heroImage from "../../../assets/images/home/hero/scandinavian-interior-mockup-wall-decal-background 1.png";

export default function Hero() {
  return (
    <section className="hero-section font-primary">
      <div className="hero-section-container relative w-full">
        <div className="hero-section-bg relative w-full">
          <img
            src={heroImage}
            alt="Scandinavian interior"
            className="w-full h-full object-cover"
          />

          <div
            className="
              absolute
              top-1/2
              -translate-y-1/2


              
              right-4

              w-51.25
              min-h-57.5

              xl:w-160.75
              

              rounded-[10px]
              bg-[#fff3e3]

              sm:right-6
              sm:w-65
              sm:min-h-67.5

              md:right-8
              md:w-75
              md:min-h-75

              lg:w-125

              max-md:left-1/2
              max-md:right-auto
              max-md:-translate-x-1/2

              max-[480px]:min-h-0
              
            "
          >
            <div
              className="
                p-5
                
                

                sm:p-7

                md:p-7.5

                lg:p-6

                xl:pt-15.5
                xl:pr-10.75
                xl:pb-9.25
                xl:pl-9.75

                max-[480px]:p-4

                
              "
            >
              <div>
                <p
                  className="
                    mb-1
                    text-sm
                    mt-2.5
                    font-semibold
                    tracking-[3px]
                    text-[#333333]

                    sm:text-[10px]
                    md:text-xs
                    lg:text-smxl:text-base

                    xl:font-semibold
                    xl:text-base


                    max-md:text-center
                    max-[480px]:text-[9px]
                    max-[480px]:mt-1.25
                    max-[480px]:mb-0
                  "
                >
                  New Arrival
                </p>

                <p
                  className="
                    text-base
                    leading-5
                    font-bold
                    text-primary
                    pb-1.25
                    mt-1.5     

                    sm:text-[25px]
                    sm:leading-8
                    sm:mt-1.5

                    md:text-3xl
                    md:leading-10

                    lg:text-[35px]
                    lg:leading-14

                    xl:text-[52px]
                    xl:leading-16.25
                    xl:mb-3.5
                    xl:mt-1

                    2xl:text-[52px]

                    md:text-left
                    max-md:text-center
                    max-[480px]:mt-0
                    
                    
                    "
                >
                  Discover Our
                  <br />
                  New Collection
                </p>

                <p
                  className="
                    mt-1.25
                    text-[10px]
                    font-medium
                    leading-3.25
                    text-[#333333]

                    sm:text-xs
                    sm:leading-5

                    md:text-sm
                    md:leading-5

                    lg:text-[15px]
                    lg:leading-6

                    xl:text-lg
                    xl:leading-6
                    xl:font-500

                    max-md:text-center
                    max-[480px]:text-[8px]
                    max-[480px]:hidden

                    
                  "
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                  elit tellus, luctus nec ullamcorper mattis.
                </p>
              </div>

              <div
                className="
                  
                  h-8
                  mt-4
                  bg-primary

                  sm:w-28
                  sm:h-10
                  sm:mt-4

                  md:w-32.5
                  md:h-11.25
                  md:mt-5

                  lg:w-37.5
                  lg:h-12.5
                  lg:mt-6

                  xl:w-55.5
                  xl:h-18.5
                  xl:mt-11.5

                  max-md:mx-auto
                  max-[480px]:mt-1
                  
                  
                  
                  max-[480px]:h-6.25
                  max-[480px]:w-25
                "
              >
                <Link to="/shop">
                  <button
                    className="
                  w-full
                  h-full
                  border-none
                  bg-primary
                  cursor-pointer
                  text-2.75
                  font-bold
                  text-white
                  
                  sm:text-[10px]
                  md:text-xs
                  lg:text-sm
                  xl:text-base
                  
                  max-[480px]:text-[10px]
                  "
                  >
                    BUY NOW
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
