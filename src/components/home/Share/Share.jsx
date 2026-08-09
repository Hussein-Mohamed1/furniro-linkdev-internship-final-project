import img36 from "../../../assets/images/home/share-your-setup/Rectangle 36.png";
import img37 from "../../../assets/images/home/share-your-setup/Rectangle 37.png";
import img38 from "../../../assets/images/home/share-your-setup/Rectangle 38.png";
import img39 from "../../../assets/images/home/share-your-setup/Rectangle 39.png";
import img40 from "../../../assets/images/home/share-your-setup/Rectangle 40.png";
import img41 from "../../../assets/images/home/share-your-setup/Rectangle 41.png";
import img43 from "../../../assets/images/home/share-your-setup/Rectangle 43.png";
import img44 from "../../../assets/images/home/share-your-setup/Rectangle 44.png";
import img45 from "../../../assets/images/home/share-your-setup/Rectangle 45.png";

export default function Share() {
  return (
    <section className="w-full">
      <div className="mt-[67px] text-center">
        <p className="text-[20px] font-semibold leading-[150%] text-[#616161]">
          Share your setup with
        </p>

        <p className="mt-[8px] text-[40px] font-bold leading-[120%] text-[#3a3a3a] max-[467px]:text-[20px]">
          #FuniroFurniture
        </p>
      </div>

      <div
        className="
          flex
          justify-center

          min-[320px]:max-[1400px]:flex-col
          min-[320px]:max-[1400px]:items-center
          min-[320px]:max-[1400px]:gap-[20px]
        "
      >
        <div
          className="
            flex
            flex-col
            gap-[13px]
            pr-[16px]

            min-[320px]:max-[1400px]:items-center
            min-[320px]:max-[1400px]:pr-0
          "
        >
          <div
            className="
              min-[320px]:max-[1400px]:flex
              min-[320px]:max-[1400px]:justify-center
              min-[320px]:max-[1400px]:flex-wrap
              min-[320px]:max-[1400px]:gap-[10px]
            "
          >
            <img
              src={img36}
              alt=""
              className="pr-[16px] pt-[51px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />

            <img
              src={img38}
              alt=""
              className="min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />
          </div>

          <div
            className="
              min-[320px]:max-[1400px]:flex
              min-[320px]:max-[1400px]:justify-center
              min-[320px]:max-[1400px]:flex-wrap
              min-[320px]:max-[1400px]:gap-[10px]
            "
          >
            <img
              src={img37}
              alt=""
              className="pr-[16px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />

            <img
              src={img39}
              alt=""
              className="pb-[80px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />
          </div>
        </div>

        <div
          className="
            grid
            items-center
            justify-center

            min-[320px]:max-[1400px]:items-center
          "
        >
          <div
            className="
              min-[320px]:max-[1400px]:flex
              min-[320px]:max-[1400px]:justify-center
              min-[320px]:max-[1400px]:flex-wrap
              min-[320px]:max-[1400px]:gap-[10px]
            "
          >
            <img
              src={img40}
              alt=""
              className="pr-[16px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />
          </div>
        </div>

        <div
          className="
            flex
            flex-col
            gap-[13px]
            pr-[11px]

            min-[320px]:max-[1400px]:items-center
            min-[320px]:max-[1400px]:pr-0
          "
        >
          <div
            className="
              min-[320px]:max-[1400px]:flex
              min-[320px]:max-[1400px]:justify-center
              min-[320px]:max-[1400px]:flex-wrap
              min-[320px]:max-[1400px]:gap-[10px]
            "
          >
            <img
              src={img43}
              alt=""
              className="pb-[16px] pr-[16px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />

            <img
              src={img45}
              alt=""
              className="pb-[15px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />
          </div>

          <div
            className="
              min-[320px]:max-[1400px]:flex
              min-[320px]:max-[1400px]:justify-center
              min-[320px]:max-[1400px]:flex-wrap
              min-[320px]:max-[1400px]:gap-[10px]
            "
          >
            <img
              src={img41}
              alt=""
              className="pr-[16px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />

            <img
              src={img44}
              alt=""
              className="pb-[46px] min-[320px]:max-[1400px]:p-0 max-[467px]:w-full max-[467px]:object-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}