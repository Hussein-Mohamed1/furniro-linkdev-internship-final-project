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
      <div className="mt-16.75 text-center">
        <p className="text-xl font-semibold leading-[150%] text-[#616161]">
          Share your setup with
        </p>

        <p className="mt-2 text-[40px] font-bold leading-[120%] text-[#3A3A3A]">
          #FuniroFurniture
        </p>
      </div>

      <div className="flex justify-center max-xl:relative max-xl:flex-col max-xl:items-center max-xl:gap-5">
        <div className="flex flex-col gap-3.25 pr-4 max-xl:items-center max-xl:pr-0">
          <div className="flex xl:flex max-xl:flex-wrap max-xl:justify-center max-xl:gap-2.5">
            <img
              src={img36}
              alt=""
              className="h-95.5 pr-4 max-xl:p-0"
            />

            <img
              src={img38}
              alt=""
                className="w-112.75 pt-17.5 max-xl:p-0"
            />
          </div>

          <div className="flex max-xl:flex max-xl:flex-wrap max-xl:justify-center max-xl:gap-2.5">
            <img
              src={img37}
              alt=""
              className="pr-4 max-xl:p-0"
            />

            <img
              src={img39}
              alt=""
              className="pb-20 max-xl:p-0"
            />
          </div>
        </div>

        <div className="grid items-center justify-center">
          <img
            src={img40}
            alt=""
            className="pr-4 max-xl:p-0"
          />
        </div>

        <div className="flex flex-col gap-3.25 max-xl:items-center max-xl:pr-0">
          <div className="flex max-xl:flex max-xl:flex-wrap max-xl:justify-center max-xl:gap-2.5">
            <img
              src={img43}
              alt=""
              className="w-72.5 pt-21.25 pr-4 max-xl:p-0"
            />

            <img
              src={img45}
              alt=""
              className="max-xl:p-0"
            />
          </div>

          <div className="flex max-xl:flex max-xl:flex-wrap max-xl:justify-center max-xl:gap-2.5">
            <img
              src={img41}
              alt=""
              className="pr-4 max-xl:p-0"
            />

            <img
              src={img44}
              alt=""
              className="pb-11.5 max-xl:p-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Share;