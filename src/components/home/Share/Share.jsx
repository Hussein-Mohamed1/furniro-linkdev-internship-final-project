import img36 from "../../../assets/images/home/share-your-setup/Rectangle 36.png";
import img37 from "../../../assets/images/home/share-your-setup/Rectangle 37.png";
import img38 from "../../../assets/images/home/share-your-setup/Rectangle 38.png";
import img39 from "../../../assets/images/home/share-your-setup/Rectangle 39.png";
import img40 from "../../../assets/images/home/share-your-setup/Rectangle 40.png";
import img41 from "../../../assets/images/home/share-your-setup/Rectangle 41.png";
import img43 from "../../../assets/images/home/share-your-setup/Rectangle 43.png";
import img44 from "../../../assets/images/home/share-your-setup/Rectangle 44.png";
import img45 from "../../../assets/images/home/share-your-setup/Rectangle 45.png";

function Share() {
  return (
    <section className="w-full">
      <div className="mt-[67px] text-center">
        <p className="text-[20px] font-semibold leading-[150%] text-[#616161]">
          Share your setup with
        </p>

        <p className="mt-[8px] text-[40px] font-bold leading-[120%] text-[#3A3A3A] max-[467px]:text-[20px]">
          #FuniroFurniture
        </p>
      </div>

      <div className="flex justify-center max-[1400px]:relative max-[1400px]:flex-col max-[1400px]:items-center max-[1400px]:gap-[20px]">
        <div className="flex flex-col gap-[13px] pr-[16px] max-[1400px]:items-center max-[1400px]:pr-0">
          <div className="flex max-[1400px]:flex max-[1400px]:flex-wrap max-[1400px]:justify-center max-[1400px]:gap-[10px]">
            <img
              src={img36}
              alt=""
              className="h-[382px] pr-[16px] max-[1400px]:p-0"
            />

            <img
              src={img38}
              alt=""
                className="w-[451px] pt-[70px]  max-[1400px]:p-0"
            />
          </div>

          <div className="flex max-[1400px]:flex max-[1400px]:flex-wrap max-[1400px]:justify-center max-[1400px]:gap-[10px]">
            <img
              src={img37}
              alt=""
              className="pr-[16px] max-[1400px]:p-0"
            />

            <img
              src={img39}
              alt=""
              className="pb-[80px] max-[1400px]:p-0"
            />
          </div>
        </div>

        <div className="grid items-center justify-center">
          <img
            src={img40}
            alt=""
            className="pr-[16px] max-[1400px]:p-0"
          />
        </div>

        <div className="flex flex-col gap-[13px] max-[1400px]:items-center max-[1400px]:pr-0">
          <div className="flex max-[1400px]:flex max-[1400px]:flex-wrap max-[1400px]:justify-center max-[1400px]:gap-[10px]">
            <img
              src={img43}
              alt=""
              className="w-[290px] pt-[85px] pr-[16px] max-[1400px]:p-0"
            />

            <img
              src={img45}
              alt=""
              className="max-[1400px]:p-0"
            />
          </div>

          <div className="flex max-[1400px]:flex max-[1400px]:flex-wrap max-[1400px]:justify-center max-[1400px]:gap-[10px]">
            <img
              src={img41}
              alt=""
              className="pr-[16px] max-[1400px]:p-0"
            />

            <img
              src={img44}
              alt=""
              className="pb-[46px] max-[1400px]:p-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Share;