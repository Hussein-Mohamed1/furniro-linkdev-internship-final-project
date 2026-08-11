// test product data
export const products = [
  {
    id: 1,
    name: "Asgaard sofa",
    subtitle: "Stylish cafe chair",
    price: 250000,
    oldPrice: 350000,
    rating: 4.5,
    reviewsCount: 5,
    isNewArrival: false,
    mainImage:
      "/src/assets/images/product/product-details/product-details-main.png",
    gallery: [
      "/src/assets/images/product/product-details/product-details-1.png",
      "/src/assets/images/product/product-details/product-details-2.png",
      "/src/assets/images/product/product-details/product-details-3.png",
      "/src/assets/images/product/product-details/product-details-4.png",
    ],
    description:
      "Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.",
    sizes: ["L", "XL", "XS"],
    colors: ["#816dfa", "#000000", "#B88E2F"],
    maxQuantity: 10,
    meta: [
      {
        title: "SKU",
        value: "SS001",
      },
      {
        title: "Category",
        value: "Sofas",
      },
      {
        title: "Tags",
        value: "Sofa, Chair, Home, Shop",
      },
    ],
  },

  {
    id: 2,
    name: "Leviosa",
    subtitle: "Stylish cafe chair",
    price: 15000,
    rating: 4,
    reviewsCount: 98,
    isNewArrival: false,
    mainImage: "/src/assets/images/common/our-products/leviosa.jpg",
    gallery: [
      "/src/assets/images/common/our-products/leviosa.jpg",
      "/src/assets/images/common/our-products/lolito.jpg",
      "/src/assets/images/product/product-details/product-details-3.png",
      "/src/assets/images/product/product-details/product-details-4.png",
    ],
    description: "A comfortable chair with a clean Scandinavian design.",
    sizes: ["M", "L"],
    colors: ["#000000", "#D9D9D9"],
    maxQuantity: 8,
    meta: [
      {
        title: "SKU",
        value: "CH002",
      },
      {
        title: "Category",
        value: "Chair",
      },
      {
        title: "Tags",
        value: "Chair, Cafe",
      },
    ],
  },

  {
    id: 3,
    name: "Lolito",
    subtitle: "Luxury big sofa",
    price: 12000,
    oldPrice: 24000,
    rating: 5,
    reviewsCount: 203,
    isNewArrival: false,
    mainImage: "/src/assets/images/common/our-products/lolito.jpg",
    gallery: [
      "/src/assets/images/common/our-products/lolito.jpg",
      "/src/assets/images/common/our-products/leviosa.jpg",
      "/src/assets/images/common/our-products/respira.jpg",
      "/src/assets/images/common/our-products/lolito3.jpg",
    ],
    description: "Spacious luxury sofa perfect for family living rooms.",
    sizes: ["L", "XL"],
    colors: ["#B88E2F", "#3A3A3A"],
    maxQuantity: 5,
    meta: [
      {
        title: "SKU",
        value: "SF001",
      },
      {
        title: "Category",
        value: "Sofa",
      },
      {
        title: "Tags",
        value: "Sofa, Living Room",
      },
    ],
  },

  {
    id: 4,
    name: "Respira",
    subtitle: "Outdoor bar table and stool",
    price: 14000,
    rating: 3.5,
    reviewsCount: 65,
    isNewArrival: true,
    mainImage: "/src/assets/images/common/our-products/respira.jpg",
    gallery: [
      "/src/assets/images/common/our-products/respira.jpg",
      "/src/assets/images/common/our-products/lolito.jpg",
      "/src/assets/images/common/our-products/leviosa.jpg",
      "/src/assets/images/common/our-products/grifo.jpg",
    ],
    description: "Outdoor furniture built with weather-resistant materials.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#6B8E23", "#8B4513"],
    maxQuantity: 15,
    meta: [
      {
        title: "SKU",
        value: "OD001",
      },
      {
        title: "Category",
        value: "Outdoor",
      },
      {
        title: "Tags",
        value: "Outdoor, Garden",
      },
    ],
  },

  {
    id: 5,
    name: "Grifo",
    subtitle: "Night lamp",
    price: 16000,
    rating: 4.5,
    reviewsCount: 42,
    isNewArrival: false,
    mainImage: "/src/assets/images/common/our-products/grifo.jpg",
    gallery: [
      "/src/assets/images/common/our-products/grifo.jpg",
      "/src/assets/images/common/our-products/lolito.jpg",
      "/src/assets/images/common/our-products/leviosa.jpg",
      "/src/assets/images/common/our-products/respira.jpg",
    ],
    description: "Modern bedside lamp with warm ambient lighting.",
    sizes: ["S", "M", "L"],
    colors: ["#FFFFFF", "#000000"],
    maxQuantity: 20,
    meta: [
      {
        title: "SKU",
        value: "LP001",
      },
      {
        title: "Category",
        value: "Lighting",
      },
      {
        title: "Tags",
        value: "Lamp, Bedroom",
      },
    ],
  },

  {
    id: 6,
    name: "Muggo",
    subtitle: "Small mug",
    price: 11000,
    rating: 4,
    reviewsCount: 30,
    isNewArrival: true,
    mainImage: "/src/assets/images/common/our-products/muggo.jpg",
    gallery: [
      "/src/assets/images/common/our-products/muggo.jpg",
      "/src/assets/images/common/our-products/lolito.jpg",
      "/src/assets/images/common/our-products/leviosa.jpg",
      "/src/assets/images/common/our-products/respira.jpg",
    ],
    description: "Ceramic mug perfect for coffee and tea lovers.",
    sizes: ["L", "XL", "XXL"],
    colors: ["#bbb5b5ff", "#8B4513", "#000000"],
    maxQuantity: 50,
    meta: [
      {
        title: "SKU",
        value: "MG001",
      },
      {
        title: "Category",
        value: "Kitchen",
      },
      {
        title: "Tags",
        value: "Mug, Kitchen",
      },
    ],
  },

  {
    id: 7,
    name: "Pingky",
    subtitle: "Cute bed set",
    price: 15000,
    oldPrice: 20000,
    rating: 2.5,
    reviewsCount: 180,
    isNewArrival: false,
    mainImage: "/src/assets/images/common/our-products/pingky.jpg",
    gallery: [
      "/src/assets/images/common/our-products/pingky.jpg",
      "/src/assets/images/common/our-products/grifo.jpg",
      "/src/assets/images/common/our-products/leviosa.jpg",
      "/src/assets/images/common/our-products/lolito.jpg",
    ],
    description: "Soft premium cotton bedding for maximum comfort.",
    sizes: ["S", "M"],
    colors: ["#FFC0CB", "#F5F5DC"],
    maxQuantity: 7,
    meta: [
      {
        title: "SKU",
        value: "BD001",
      },
      {
        title: "Category",
        value: "Bedroom",
      },
      {
        title: "Tags",
        value: "Bed, Bedroom",
      },
    ],
  },

  {
    id: 8,
    name: "Potty",
    subtitle: "Minimalist flower pot",
    price: 13000,
    rating: 3,
    reviewsCount: 55,
    isNewArrival: true,
    mainImage: "/src/assets/images/common/our-products/potty.jpg",
    gallery: [
      "/src/assets/images/common/our-products/potty.jpg",
      "/src/assets/images/common/our-products/pingky.jpg",
      "/src/assets/images/common/our-products/leviosa.jpg",
      "/src/assets/images/common/our-products/lolito.jpg",
    ],
    description: "Minimal ceramic flower pot for indoor decoration.",
    sizes: ["S", "M"],
    colors: ["#f47272ff", "#D3D3D3"],
    maxQuantity: 25,
    meta: [
      {
        title: "SKU",
        value: "PT001",
      },
      {
        title: "Category",
        value: "Decoration",
      },
      {
        title: "Tags",
        value: "Plant, Decoration",
      },
    ],
  },
];

export let cartItems = [
  {
    id: 1,
    productId: 1,
    name: "Asgaard sofa",
    price: 250000,
    quantity: 1,
    image:
      "/src/assets/images/product/product-details/product-details-main.png",
  },
];
