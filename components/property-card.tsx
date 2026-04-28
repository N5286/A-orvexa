"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    location: string;
    distance: string;
    dates: string;
    price: number;
    rating: number;
    images: string[];
    isGuestFavorite?: boolean;
  };
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Carousel */}
      <div className="relative aspect-square rounded-xl overflow-hidden">
        <Image
          src={property.images[currentImageIndex]}
          alt={property.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />

        {/* Guest Favorite Badge */}
        {property.isGuestFavorite && (
          <div className="absolute top-3 left-3 bg-background text-foreground text-xs font-medium px-3 py-1 rounded-full shadow-sm">
            Guest favorite
          </div>
        )}

        {/* Like Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-transparent hover:bg-transparent"
          onClick={toggleLike}
        >
          <Heart
            className={`h-6 w-6 ${
              isLiked
                ? "fill-primary text-primary"
                : "fill-black/40 text-white stroke-2"
            }`}
          />
        </Button>

        {/* Navigation Arrows */}
        {isHovered && property.images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/80 hover:bg-background shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/80 hover:bg-background shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}

        {/* Image Indicators */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {property.images.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 w-1.5 rounded-full transition-all ${
                  index === currentImageIndex
                    ? "bg-background"
                    : "bg-background/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="mt-3">
        <div className="flex justify-between items-start">
          <h3 className="font-medium text-foreground">{property.location}</h3>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-foreground" />
            <span className="text-sm">{property.rating}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{property.distance}</p>
        <p className="text-sm text-muted-foreground">{property.dates}</p>
        <p className="mt-1">
          <span className="font-medium">KSh {property.price.toLocaleString()}</span>{" "}
          <span className="text-muted-foreground">night</span>
        </p>
      </div>
    </div>
  );
}
