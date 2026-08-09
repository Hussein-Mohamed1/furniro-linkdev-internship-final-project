export default function CartHeader() {
    return (
        <div className="ml-auto flex h-13.75 w-204.25 items-center rounded-px bg-background-secondary py-3.75 font-primary text-[16px] font-semibold text-text-dark">
            <span className="ml-35.5 mr-28.5">
                Product
            </span>

            <span className="mr-34.25">
                Price
            </span>

            <span className="mr-9">
                Quantity
            </span>

            <span className="mr-36.555">
                Subtotal
            </span>

            <span />
        </div>
    );
}