export default function CartCheckout() {
    return (
        <aside className="flex items-center justify-between flex-col font-primary  w-98.25 h-97.5  bg-background-secondary pt-15 px-17.5 pb-6.25 shadow-sm sm:px-8 sm:py-10 lg:max-w-98.25 lg:px-10">
            <h2 className="mb-6.25  text-center text-3xl font-semibold text-heading">
                Cart Totals
            </h2>

            <div className="">
                <div className="w-full flex items-center justify-between  mb-3.75  pb-4">
                    <span className="text-base font-medium text-heading">Subtotal</span>
                    <span className="text-base text-text-footer">Rs 250,000.00</span>
                </div>

                <div className="w-full flex items-center justify-between gap-6">
                    <span className="text-base font-medium text-heading">Total</span>
                    <span className="text-xl font-medium text-primary">Rs. 250,000.00</span>
                </div>
            </div>

            <button
                type="button"
                className="flex justify-center items-center w-55.5 h-14.5 mb-3.75 bg-transparent text-text-dark border border-black rounded-3xl text-5 font-primary cursor-pointer transition-all duration-300 ease-in-out hover:bg-primary hover:text-white active:scale-100"
            >
                Check Out
            </button>
        </aside>
    );
}