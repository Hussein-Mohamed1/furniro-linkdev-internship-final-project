export default function BannerIcons() {
  return (
    <section className="mt-21.25 min-h-67.5 w-full bg-[#faf3ea] font-primary ">
      <div className="flex flex-wrap items-center justify-between gap-13.825 px-13.25 py-25 xl:justify-between max-sm:flex-col max-sm:justify-center max-sm:gap-12.5 max-sm:px-5 max-sm:py-10">
        
        <div className="flex items-center gap-2.5 max-sm:flex-col max-sm:text-center">
          <i className="icon-trophy text-6xl text-#242424"/>

          <div className="flex flex-col gap-0.5">
            <p className="m-0 text-[25px] font-semibold leading-150% text-#242424">
              High Quality
            </p>

            <p className="m-0 text-xl font-medium leading-150% text-gray-500">
              crafted from top materials
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 max-sm:flex-col max-sm:text-center">
          <i className="icon-verify text-6xl text-#242424"/>

          <div className="flex flex-col gap-0.5">
            <p className="m-0 text-[25px] font-semibold leading-150% text-#242424">
              Warranty Protection
            </p>

            <p className="m-0 text-xl font-medium leading-150% text-gray-500">
              Over 2 years
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 max-sm:flex-col max-sm:text-center">
          <i className="icon-shipping text-6xl text-#242424"/>

          <div className="flex flex-col gap-0.5">
            <p className="m-0 text-[25px] font-semibold leading-150% text-#242424">
              Free Shipping
            </p>

            <p className="m-0 text-xl font-medium leading-150% text-gray-500">
              Order over 150 $
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 max-sm:flex-col max-sm:text-center">
          <i className="icon-customer-support text-6xl text-#242424" />

          <div className="flex flex-col gap-0.5">
            <p className="m-0 text-[25px] font-semibold leading-150% text-#242424">
              24 / 7 Support
            </p>

            <p className="m-0 text-xl font-medium leading-150% text-gray-500">
              Dedicated support
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
