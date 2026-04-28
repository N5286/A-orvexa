"use client";

import { PropertyCard } from "./property-card";

const properties = [
  {
    id: "1",
    title: "Luxury Safari Lodge",
    location: "Maasai Mara, Kenya",
    distance: "View of the savannah",
    dates: "Mar 15-20",
    price: 25000,
    rating: 4.97,
    images: ["/images/safari-lodge.jpg"],
    isGuestFavorite: true,
  },
  {
    id: "2",
    title: "Beachfront Villa",
    location: "Diani Beach, Kenya",
    distance: "Steps from the beach",
    dates: "Mar 10-15",
    price: 18500,
    rating: 4.92,
    images: ["/images/beach-villa.jpg"],
    isGuestFavorite: true,
  },
  {
    id: "3",
    title: "Lake House Retreat",
    location: "Lake Naivasha, Kenya",
    distance: "Lakeside property",
    dates: "Apr 1-6",
    price: 12000,
    rating: 4.85,
    images: ["/images/lake-house.jpg"],
  },
  {
    id: "4",
    title: "Modern City Apartment",
    location: "Nairobi, Kenya",
    distance: "Westlands neighborhood",
    dates: "Mar 20-25",
    price: 8500,
    rating: 4.88,
    images: ["/images/city-apartment.jpg"],
  },
  {
    id: "5",
    title: "Mountain View Cabin",
    location: "Mount Kenya, Kenya",
    distance: "Mountain views",
    dates: "Apr 5-10",
    price: 15000,
    rating: 4.94,
    images: ["/images/mountain-cabin.jpg"],
    isGuestFavorite: true,
  },
  {
    id: "6",
    title: "Coastal Cottage",
    location: "Mombasa, Kenya",
    distance: "Old Town charm",
    dates: "Mar 25-30",
    price: 9500,
    rating: 4.79,
    images: ["/images/coastal-cottage.jpg"],
  },
  {
    id: "7",
    title: "Safari Tent Experience",
    location: "Amboseli, Kenya",
    distance: "Kilimanjaro views",
    dates: "Apr 10-15",
    price: 22000,
    rating: 4.96,
    images: ["/images/safari-tent.jpg"],
    isGuestFavorite: true,
  },
  {
    id: "8",
    title: "Treehouse Escape",
    location: "Nanyuki, Kenya",
    distance: "In the forest",
    dates: "Apr 15-20",
    price: 14000,
    rating: 4.91,
    images: ["/images/treehouse.jpg"],
  },
  {
    id: "9",
    title: "Eco Lodge",
    location: "Lake Nakuru, Kenya",
    distance: "Wildlife sanctuary",
    dates: "May 1-6",
    price: 16500,
    rating: 4.87,
    images: ["/images/eco-lodge.jpg"],
  },
  {
    id: "10",
    title: "Luxury Penthouse",
    location: "Nairobi, Kenya",
    distance: "Karen area",
    dates: "May 5-10",
    price: 28000,
    rating: 4.98,
    images: ["/images/luxury-penthouse.jpg"],
    isGuestFavorite: true,
  },
  {
    id: "11",
    title: "Farm Stay",
    location: "Eldoret, Kenya",
    distance: "Rural experience",
    dates: "May 10-15",
    price: 7500,
    rating: 4.82,
    images: ["/images/farm-stay.jpg"],
  },
  {
    id: "12",
    title: "Island Getaway",
    location: "Lamu Island, Kenya",
    distance: "Historic island",
    dates: "May 15-20",
    price: 20000,
    rating: 4.93,
    images: ["/images/island-getaway.jpg"],
    isGuestFavorite: true,
  },
];

export function PropertyGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
