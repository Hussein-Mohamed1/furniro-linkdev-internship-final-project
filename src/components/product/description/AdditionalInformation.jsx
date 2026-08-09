
const additionalInformationData = {
    weight: "7 pounds",
    dimension: "242 x 140 x 140 mm",
    color: "Cream, Black",
};

export default function AdditionalInformation() {
    return (
            <div className="mx-auto w-full max-w-200 overflow-hidden rounded-3xl bg-surface  ring-1 ring-product-separator font-primary">
            <table className="w-full border-collapse text-left text-sm md:text-base">
                <tbody>
                    <tr className="border-b border-product-separator bg-surface last:border-b-0">
                        <th className="w-1/3 px-5 py-4 font-medium text-heading sm:px-6 lg:px-8 bg-primary">
                            Weight
                        </th>
                        <td className="px-5 py-4 text-text-secondary sm:px-6 lg:px-8">
                            {additionalInformationData.weight}
                        </td>
                    </tr>
                    <tr className="border-b border-product-separator bg-surface last:border-b-0">
                        <th className="w-[30%] bg-primary px-5 py-4 font-medium text-heading sm:px-6 lg:px-8">
                            Dimensions
                        </th>
                        <td className="px-5 py-4 text-text-secondary sm:px-6 lg:px-8">
                            {additionalInformationData.dimension}
                        </td>
                    </tr>
                    <tr className="border-b-0 border-product-separator bg-surface ">
                        <th className="w-[30%] bg-primary px-5 py-4 font-medium text-heading sm:px-6 lg:px-8">
                            Color
                        </th>
                        <td className="px-5 py-4 text-text-secondary sm:px-6 lg:px-8">
                            {additionalInformationData.color}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}