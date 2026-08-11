import sofa1Default from "../../../assets/images/product/description/sofa1.png";
import sofa2Default from "../../../assets/images/product/description/sofa2.png";

export default function Description({ description, images }) {
    const img1 = images?.[0] ?? sofa1Default;
    const img2 = images?.[1] ?? sofa2Default;

    return (
        <div className="mx-auto flex w-full max-w-315 flex-col gap-8 px-0 sm:gap-10 lg:gap-12 font-primary ">
            <div className="flex max-w-none flex-col gap-4 text-justify">
                <p className="text-sm leading-7 text-text-secondary md:text-base">
                    {description}
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 md:gap-6 ">
                <img
                    className=" w-151.25 h-87 rounded-2xl bg-background-secondary object-cover"
                    src={img1}
                    alt="Product View 1"
                />
                <img
                    className=" w-151.25 h-87 rounded-2xl bg-background-secondary object-cover"
                    src={img2}
                    alt="Product View 2"
                />
            </div>
        </div>
    );
}