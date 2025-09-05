import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Maximize2, ChevronRight } from "lucide-react";

interface Property {
  id: string;
  title: string;
  price: number;
  rating: number;
  location: {
    lat: number;
    lng: number;
  };
  image: string;
}

interface MapViewProps {
  properties?: Property[];
  onPropertySelect?: (propertyId: string) => void;
  selectedProperty?: string | null;
}

const MapView = ({
  properties = mockProperties,
  onPropertySelect = () => {},
  selectedProperty = null,
}: MapViewProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeProperty, setActiveProperty] = useState<string | null>(
    selectedProperty,
  );

  const handleMarkerClick = (propertyId: string) => {
    setActiveProperty(propertyId);
    onPropertySelect(propertyId);
  };

  const handleClosePreview = () => {
    setActiveProperty(null);
    onPropertySelect(null);
  };

  const handleViewDetails = (propertyId: string) => {
    // Navigate to property details page
    console.log(`Navigate to property details: ${propertyId}`);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const activePropertyData = properties.find((p) => p.id === activeProperty);

  return (
    <div
      className={`relative bg-gray-100 rounded-lg overflow-hidden ${isFullscreen ? "fixed inset-0 z-50" : "h-full"}`}
    >
      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <Button
          variant="outline"
          size="icon"
          className="bg-white shadow-md"
          onClick={toggleFullscreen}
        >
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>

      {/* Map Placeholder */}
      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
        <div className="text-gray-500 text-center">
          <p className="mb-2">Interactive Map</p>
          <p className="text-sm">Map SDK would be integrated here</p>
        </div>

        {/* Property Markers (Placeholder) */}
        {properties.map((property) => (
          <div
            key={property.id}
            className={`absolute w-8 h-8 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer
              ${getRandomPosition()}`}
            onClick={() => handleMarkerClick(property.id)}
          >
            <div
              className={`
              w-full h-full rounded-full flex items-center justify-center
              ${activeProperty === property.id ? "bg-primary text-white" : "bg-white text-primary"}
              border-2 border-primary shadow-md transition-all hover:scale-110
            `}
            >
              ${property.price}
            </div>
          </div>
        ))}
      </div>

      {/* Property Preview */}
      {activePropertyData && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-md z-20">
          <Card className="shadow-lg">
            <CardContent className="p-0 relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 z-10 bg-white/80 rounded-full"
                onClick={handleClosePreview}
              >
                <X className="h-4 w-4" />
              </Button>

              <div className="flex">
                <div className="w-1/3">
                  <img
                    src={activePropertyData.image}
                    alt={activePropertyData.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-2/3 p-4">
                  <h3 className="font-medium text-sm line-clamp-1">
                    {activePropertyData.title}
                  </h3>
                  <div className="flex items-center text-sm mt-1">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1">{activePropertyData.rating}</span>
                  </div>
                  <p className="mt-2 font-semibold">
                    ${activePropertyData.price} night
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 w-full"
                    onClick={() => handleViewDetails(activePropertyData.id)}
                  >
                    View Details <ChevronRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

// Helper function to generate random positions for the markers in the placeholder
const getRandomPosition = () => {
  const positions = [
    "top-1/4 left-1/4",
    "top-1/3 left-2/3",
    "top-1/2 left-1/5",
    "top-2/3 left-1/2",
    "top-3/4 left-3/4",
    "top-1/5 left-1/2",
    "top-2/5 left-1/3",
    "top-3/5 left-4/5",
  ];
  return positions[Math.floor(Math.random() * positions.length)];
};

// Mock data for properties
const mockProperties: Property[] = [
  {
    id: "1",
    title: "Luxury Apartment with Ocean View",
    price: 120,
    rating: 4.8,
    location: { lat: 34.052235, lng: -118.243683 },
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80",
  },
  {
    id: "2",
    title: "Cozy Cabin in the Woods",
    price: 95,
    rating: 4.6,
    location: { lat: 34.053235, lng: -118.253683 },
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&q=80",
  },
  {
    id: "3",
    title: "Downtown Loft with City Views",
    price: 150,
    rating: 4.9,
    location: { lat: 34.055235, lng: -118.233683 },
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80",
  },
  {
    id: "4",
    title: "Beachfront Villa with Private Pool",
    price: 210,
    rating: 5.0,
    location: { lat: 34.057235, lng: -118.263683 },
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80",
  },
  {
    id: "5",
    title: "Modern Studio in Arts District",
    price: 85,
    rating: 4.5,
    location: { lat: 34.051235, lng: -118.223683 },
    image:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400&q=80",
  },
];

export default MapView;
