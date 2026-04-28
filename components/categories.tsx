"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  {
    id: "safari",
    name: "Safari Lodges",
    icon: "🦁",
  },
  {
    id: "beach",
    name: "Beachfront",
    icon: "🏖️",
  },
  {
    id: "lakeside",
    name: "Lakeside",
    icon: "🏞️",
  },
  {
    id: "city",
    name: "City Stays",
    icon: "🏙️",
  },
  {
    id: "mountain",
    name: "Mountain",
    icon: "⛰️",
  },
  {
    id: "treehouse",
    name: "Treehouses",
    icon: "🌳",
  },
  {
    id: "farm",
    name: "Farm Stays",
    icon: "🌾",
  },
  {
    id: "luxury",
    name: "Luxury",
    icon: "✨",
  },
  {
    id: "budget",
    name: "Budget",
    icon: "💰",
  },
  {
    id: "camping",
    name: "Camping",
    icon: "⛺",
  },
  {
    id: "eco",
    name: "Eco-Lodges",
    icon: "🌿",
  },
  {
    id: "historical",
    name: "Historical",
    icon: "🏛️",
  },
];

export function Categories() {
  const [activeCategory, setActiveCategory] = useState("safari");
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="sticky top-20 z-40 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 py-4">
          {/* Left Arrow */}
          <Button
            variant="outline"
            size="icon"
            className="hidden md:flex shrink-0 rounded-full border-border"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {/* Categories */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide flex-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex flex-col items-center gap-2 min-w-fit pb-2 border-b-2 transition-all ${
                  activeCategory === category.id
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted"
                }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <span className="text-xs font-medium whitespace-nowrap">
                  {category.name}
                </span>
              </button>
            ))}
          </div>

          {/* Right Arrow */}
          <Button
            variant="outline"
            size="icon"
            className="hidden md:flex shrink-0 rounded-full border-border"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Filters Button */}
          <Button
            variant="outline"
            className="shrink-0 gap-2 rounded-xl border-border"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
