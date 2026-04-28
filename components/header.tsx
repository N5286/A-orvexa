"use client";

import { useState } from "react";
import { Search, Globe, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">K</span>
            </div>
            <span className="text-xl font-bold text-primary hidden sm:block">
              kenbab
            </span>
          </div>

          {/* Search Bar */}
          <div
            className={`hidden md:flex items-center border rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
              isSearchFocused ? "shadow-md" : ""
            }`}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          >
            <button className="text-sm font-medium pr-4 border-r border-border">
              Anywhere in Kenya
            </button>
            <button className="text-sm font-medium px-4 border-r border-border">
              Any week
            </button>
            <button className="text-sm text-muted-foreground px-4">
              Add guests
            </button>
            <div className="bg-primary text-primary-foreground p-2 rounded-full">
              <Search className="h-4 w-4" />
            </div>
          </div>

          {/* Mobile Search */}
          <button className="md:hidden flex items-center gap-3 border rounded-full px-4 py-2 shadow-sm flex-1 mx-4">
            <Search className="h-5 w-5" />
            <div className="text-left">
              <p className="text-sm font-medium">Anywhere in Kenya</p>
              <p className="text-xs text-muted-foreground">
                Any week · Add guests
              </p>
            </div>
          </button>

          {/* Right Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="hidden lg:flex text-sm font-medium rounded-full"
            >
              Become a Host
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Globe className="h-5 w-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 rounded-full px-3 py-2 border-border"
                >
                  <Menu className="h-4 w-4" />
                  <div className="bg-muted-foreground rounded-full p-1">
                    <User className="h-4 w-4 text-background" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem className="font-medium">Sign up</DropdownMenuItem>
                <DropdownMenuItem>Log in</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Host your home</DropdownMenuItem>
                <DropdownMenuItem>Help Center</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
