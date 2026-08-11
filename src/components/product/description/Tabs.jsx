import { useState } from "react";
import Review from "./Review";
import AdditionalInformation from "./AdditionalInformation";
import Description from "./Description";

export default function Tabs({
    description,
    images,
    weight,
    dimension,
    color,
    reviews,
    reviewsCount,
}) {
    const [activeTab, setActiveTab] = useState("description");

    const tabs = [
        { key: "description", label: "Description", count: null },
        { key: "additional", label: "Additional Information", count: null },
        { key: "reviews", label: "Reviews", count: reviewsCount ?? null },
    ];

    return (
        <section>
            <hr className="w-full color-product-separator px-4 py-10 sm:px-6 md:py-12 lg:px-8" />
            <div className="mx-auto flex flex-col font-primary ">
                <div className="flex flex-wrap  justify-center gap-4 pb-5 sm:gap-8">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.key;

                        return (
                            <button
                                key={tab.key}
                                type="button"
                                className={`relative px-1 py-2 text-lg transitions duration-200 sm:text-xl md:text-2xl ${isActive ? "font-bold text-heading after:absolute after:inset-x-0 after:bottom-[-1.5px] after:h-0.5 after:rounded-full after:bg-primary after:content-['']" : "font-normal text-text-secondary hover:text-heading"}`}
                                onClick={() => setActiveTab(tab.key)}
                            >
                                {tab.label}
                                {tab.count ? ` [${tab.count}]` : ""}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className="flex-1 pt-8">
                {activeTab === "description" && (
                    <Description
                        description={description}
                        images={images}
                    />
                )}
                {activeTab === "additional" && (
                    <AdditionalInformation
                        weight={weight}
                        dimension={dimension}
                        color={color}
                    />
                )}
                {activeTab === "reviews" && (
                    <Review
                        reviews={reviews ?? []}
                    />
                )}
            </div>
        </section>
    );
}