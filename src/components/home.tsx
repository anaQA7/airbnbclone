import React, { useState } from "react";
import { Search, Menu, User, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import PropertyGrid from "./PropertyGrid";
import FilterSidebar from "./FilterSidebar";
import MapView from "./MapView";

const Home = () => {
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
              className="h-8 w-8 text-red-500 fill-current"
            >
              <path d="M224 373.12c-25.24-31.67-40.08-59.43-45-83.18-22.55-88 112.61-88 90.06 0-5.45 24.25-20.29 52-45 83.18zm138.15 73.23c-42.06 18.31-83.67-10.88-119.3-50.47 103.9-130.07 46.11-200-18.85-200-54.92 0-85.16 46.51-73.28 100.5 6.93 29.19 25.23 62.39 54.43 99.5-32.53 36.05-60.55 52.69-85.15 54.92-50 7.43-89.11-41.06-71.3-91.09 15.1-39.16 111.72-231.18 115.87-241.56 15.75-30.07 25.56-57.4 59.38-57.4 32.34 0 43.4 25.94 60.37 59.87 36 70.62 89.35 177.48 114.84 239.09 13.17 33.07-1.37 71.29-37.01 86.64zm47-136.12C280.27 35.93 273.13 32 224 32c-45.52 0-64.87 31.67-84.66 72.79C33.18 317.1 22.89 347.19 22 349.81-3.22 419.14 48.74 480 111.63 480c21.71 0 60.61-6.06 112.37-62.4 58.68 63.78 101.26 62.4 112.37 62.4 62.89.05 114.85-60.86 89.61-130.19.02-3.89-16.82-38.9-16.82-39.58z" />
            </svg>
            <span className="ml-2 text-xl font-bold text-red-500">airbnb</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center border rounded-full p-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="px-4 font-medium">Anywhere</div>
            <div className="border-l border-r px-4 font-medium">Any week</div>
            <div className="px-4 text-gray-500">Add guests</div>
            <Button
              size="icon"
              variant="ghost"
              className="rounded-full bg-red-500 text-white"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:flex">
              <span>Become a Host</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex rounded-full"
            >
              <Globe className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 rounded-full border shadow-sm"
            >
              <Menu className="h-4 w-4" />
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 pb-4">
          <Button
            variant="outline"
            className="w-full flex items-center justify-between rounded-full shadow-sm"
          >
            <div className="flex items-center">
              <Search className="h-4 w-4 mr-2" />
              <span>Where to?</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs border px-2 py-1 rounded-full">
                Filters
              </span>
            </div>
          </Button>
        </div>

        {/* Category Tabs */}
        <div className="px-4 pb-4 overflow-x-auto">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full justify-start bg-transparent overflow-x-auto">
              <TabsTrigger value="all" className="rounded-full px-4">
                All
              </TabsTrigger>
              <TabsTrigger value="amazing-views" className="rounded-full px-4">
                Amazing views
              </TabsTrigger>
              <TabsTrigger value="tiny-homes" className="rounded-full px-4">
                Tiny homes
              </TabsTrigger>
              <TabsTrigger value="cabins" className="rounded-full px-4">
                Cabins
              </TabsTrigger>
              <TabsTrigger value="beachfront" className="rounded-full px-4">
                Beachfront
              </TabsTrigger>
              <TabsTrigger value="luxury" className="rounded-full px-4">
                Luxury
              </TabsTrigger>
              <TabsTrigger value="countryside" className="rounded-full px-4">
                Countryside
              </TabsTrigger>
              <TabsTrigger value="mansions" className="rounded-full px-4">
                Mansions
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* View Toggle */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-black rounded-full shadow-lg p-1">
            <div className="flex items-center">
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                className={`rounded-full px-4 ${viewMode === "list" ? "bg-white text-black" : "text-white"}`}
                onClick={() => setViewMode("list")}
              >
                List
              </Button>
              <Button
                variant={viewMode === "map" ? "default" : "ghost"}
                className={`rounded-full px-4 ${viewMode === "map" ? "bg-white text-black" : "text-white"}`}
                onClick={() => setViewMode("map")}
              >
                Map
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filter Sidebar */}
          <div
            className={`md:w-1/4 ${showFilters ? "block" : "hidden md:block"}`}
          >
            <FilterSidebar onClose={() => setShowFilters(false)} />
          </div>

          {/* Property Grid or Map View */}
          <div className="md:w-3/4">
            {viewMode === "list" ? <PropertyGrid /> : <MapView />}
          </div>
        </div>
      </main>

      {/* Mobile Filter Button */}
      <div className="md:hidden fixed bottom-24 left-1/2 transform -translate-x-1/2 z-20">
        <Button
          variant="default"
          className="rounded-full shadow-lg px-6"
          onClick={() => setShowFilters(true)}
        >
          Filters
        </Button>
      </div>
    </div>
  );
};

export default Home;
