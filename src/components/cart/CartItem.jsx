import productDetailsMain from '../../assets/images/product/product-details/product-details-main.png';

export default function CartItem() {
    return (
        <div className="mt-13.75 ml-18  flex items-center">

            <div className="flex items-center gap-3.75 " >
                <img
                    src={productDetailsMain}
                    alt="Asgaard sofa"
                    className="h-26.25 w-26.25 rounded-2.5 bg-background-secondary object-cover"
                />

                <span className="ml-8.4825 mr-17 ml-10 text-color-text-footer-gray">
                    Asgaard sofa
                </span>
            </div>

            <span className="mr-21 text-base text-color-text-footer-gray lg:text-color-text-dark">
                Rs. 250,000.00
            </span>

            <div className="flex lg:justify-center">
                <input
                    className="mr-13.5  h-10 w-10 rounded-[5px] border border-color-cart-border bg-transparent text-center outline-none"
                    type="text"
                    readOnly
                    value="1"
                />
            </div>

           
            <span className="mr-12 text-base font-medium text-color-text-dark">
                Rs. 250,000.00
            </span>

       
            <button
                type="button"
                className="cursor-pointer border-none bg-transparent text-lg text-primary transition-opacity duration-200 hover:opacity-70"
                aria-label="Remove item"
            >
                <span className="icon-trush" />
            </button>

        </div>
    );
}