import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Cozy Apartment",
    rating: 4.5,
    address: { city: "Lagos", country: "Nigeria" },
    image: "/images/cozy-apartment-main.jpg",
    images: [
      "/images/cozy-apartment-1.jpg",
      "/images/cozy-apartment-2.jpg",
      "/images/cozy-apartment-3.jpg"
    ],
    description: "A cozy apartment perfect for couples and solo travelers.",
    category: ["Wi-Fi", "Air Conditioning", "Kitchen", "Parking"],
    price: 50,
    reviews: [
      {
        name: "Goodness",
        avatar: "/avatars/goodness.jpg",
        rating: 5,
        comment: "Loved staying here, very clean and comfortable!"
      },
      {
        name: "Chidi",
        avatar: "/avatars/chidi.jpg",
        rating: 4,
        comment: "Great location and friendly host."
      }
    ]
  },
  // Add more property samples as needed
];
