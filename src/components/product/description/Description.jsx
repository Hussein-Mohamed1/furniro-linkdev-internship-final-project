import sofa1 from "../../../assets/images/product/description/sofa1.png";
import sofa2 from "../../../assets/images/product/description/sofa2.png";


export default function Description() {
    return (
        <div className="mx-auto flex w-full max-w-315 flex-col gap-8 px-0 sm:gap-10 lg:gap-12 font-primary ">
            <div className="flex max-w-none flex-col gap-4 text-justify">
                <p className="text-sm leading-7 text-text-secondary md:text-base">
                    Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn
                    portable active stereo speaker takes the unmistakable look and sound
                    of Marshall, unplugs the chords, and takes the show on the road.
                </p>
                <p className="text-sm leading-7 text-text-secondary md:text-base">
                    Weighing in under 7 pounds, the Kilburn is a lightweight piece of
                    vintage styled engineering. Setting the bar as one of the loudest
                    speakers in its class, the Kilburn is a compact, stout-hearted hero
                    with a well-balanced audio which boasts a clear midrange and
                    extended highs for a sound that is both articulate and pronounced.
                    The analogue knobs allow you to fine tune the controls to your
                    personal preferences while the guitar-influenced leather strap
                    enables easy and stylish travel.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 md:gap-6 ">
                <img
                    className=" w-151.25 h-87 rounded-2xl bg-background-secondary object-cover"
                    src={sofa1}
                    alt="Sofa View 1"
                />
                <img
                    className=" w-151.25 h-87 rounded-2xl bg-background-secondary object-cover"
                    src={sofa2}
                    alt="Sofa View 2"
                />
            </div>
        </div>
    );
}