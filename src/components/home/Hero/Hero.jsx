import heroImage from "../../../assets/images/home/hero/scandinavian-interior-mockup-wall-decal-background 1.png";

export default function Hero() {
  return (
    <section className="hero-section">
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
              right-[58px]
              w-[643px]
              min-h-[443px]
              rounded-[10px]
              bg-[#fff3e3]

              max-[900px]:w-[350px]
              max-[900px]:min-h-[376px]

              max-[776px]:w-[300px]
              max-[776px]:min-h-[315px]

              max-[660px]:left-1/2
              max-[660px]:right-auto
              max-[660px]:-translate-x-1/2
              max-[660px]:w-[250px]
              max-[660px]:min-h-[250px]

              max-[520px]:w-[207px]
              max-[520px]:min-h-[178px]

              max-[375px]:w-[155px]
              max-[375px]:min-h-[145px]
            "
          >
            <div
              className="
                pt-[62px]
                pr-[43px]
                pb-[37px]
                pl-[39px]

                max-[900px]:p-[20px]
                max-[776px]:p-[15px]
                max-[660px]:p-[10px]
                max-[520px]:pt-[8px]
                max-[520px]:pr-[10px]
                max-[520px]:pb-[10px]
                max-[520px]:pl-[10px]
                max-[375px]:pt-[6px]
                max-[375px]:pr-[12px]
                max-[375px]:pb-[10px]
                max-[375px]:pl-[8px]
              "
            >
              <div>
                <p
                  className="
                    mb-[4px]
                    text-[16px]
                    font-semibold
                    tracking-[3px]
                    text-[#333333]

                    max-[900px]:text-[14px]
                    max-[776px]:text-[12px]
                    max-[660px]:text-[10px]
                    max-[660px]:text-center
                    max-[520px]:text-[8px]
                    max-[375px]:text-[6px]
                  "
                >
                  New Arrival
                </p>

                <p
                  className="
                    mt-[4px]
                    mb-[14px]
                    text-[52px]
                    font-bold
                    leading-[65px]
                    text-primary

                    max-[900px]:text-[35px]
                    max-[900px]:leading-[57px]
                    max-[776px]:text-[30px]
                    max-[660px]:text-[25px]
                    max-[660px]:leading-[40px]
                    max-[660px]:text-center
                    max-[520px]:text-[17px]
                    max-[520px]:leading-[20px]
                    max-[520px]:pb-[5px]
                    max-[375px]:text-[15px]
                    max-[375px]:leading-[18px]
                  "
                >
                  Discover Our
                  <br />
                  New Collection
                </p>

                <p
                  className="
                    mb-[2px]
                    text-[18px]
                    font-medium
                    leading-[24px]
                    text-[#333333]

                    max-[900px]:text-[15px]
                    max-[776px]:text-[14px]
                    max-[660px]:text-[12px]
                    max-[660px]:leading-[20px]
                    max-[660px]:text-center
                    max-[660px]:mt-[-5px]
                    max-[660px]:mb-[20px]
                    max-[520px]:text-[10px]
                    max-[520px]:leading-[13px]
                    max-[375px]:text-[8px]
                    max-[375px]:leading-[10px]
                    max-[375px]:mb-[10px]
                  "
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Ut elit tellus, luctus nec ullamcorper mattis.
                </p>
              </div>

              <div
                className="
                  w-[222px]
                  h-[74px]
                  mt-[46px]
                  bg-primary

                  max-[900px]:w-[150px]
                  max-[900px]:h-[50px]

                  max-[776px]:w-[130px]
                  max-[776px]:h-[45px]
                  max-[776px]:mt-[15px]

                  max-[660px]:h-[35px]
                  max-[660px]:mt-[10px]
                  max-[660px]:mx-auto

                  max-[520px]:h-[30px]

                  max-[375px]:w-[80px]
                  max-[375px]:h-[25px]
                "
              >
                <button
                  className="
                    w-full
                    h-full
                    border-none
                    bg-primary
                    cursor-pointer
                    text-[16px]
                    font-bold
                    text-white

                    max-[900px]:text-[14px]
                    max-[776px]:text-[12px]
                    max-[660px]:text-[10px]
                    max-[520px]:text-[8px]
                    max-[375px]:text-[7px]
                  "
                >
                  BUY NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}