import React from "react";
import PropertyCard from "./PropertyCard";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  images: string[];
  beds: number;
  baths: number;
  dates?: string;
  isSaved?: boolean;
}

interface PropertyGridProps {
  properties?: Property[];
  onLoadMore?: () => void;
  isLoading?: boolean;
}

const PropertyGrid = ({
  properties = defaultProperties,
  onLoadMore,
  isLoading = false,
}: PropertyGridProps) => {
  // Ref for intersection observer to implement infinite scroll
  const observerTarget = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && onLoadMore && !isLoading) {
          onLoadMore();
        }
      },
      { threshold: 0.1 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [onLoadMore, isLoading]);

  return (
    <div className="bg-white w-full h-full overflow-y-auto p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            id={property.id}
            title={property.title}
            location={property.location}
            price={property.price}
            rating={property.rating}
            images={property.images}
            beds={property.beds}
            baths={property.baths}
            dates={property.dates}
            isSaved={property.isSaved}
          />
        ))}
      </div>

      {/* Loading indicator and observer target for infinite scroll */}
      <div
        ref={observerTarget}
        className="w-full h-20 flex items-center justify-center mt-6"
      >
        {isLoading && (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-2 text-gray-600">
              Loading more properties...
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// Default properties for development and when no properties are provided
const defaultProperties: Property[] = [
  {
    id: "1",
    title: "Modern Apartment with Ocean View",
    location: "Miami Beach, Florida",
    price: 150,
    rating: 4.92,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80",
    ],
    beds: 2,
    baths: 1,
    dates: "Jun 1-6",
  },
  {
    id: "2",
    title: "Cozy Mountain Cabin",
    location: "Aspen, Colorado",
    price: 210,
    rating: 4.85,
    images: [
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1520251160641-de1fb8007822?w=800&q=80",
    ],
    beds: 3,
    baths: 2,
    dates: "Jul 10-15",
    isSaved: true,
  },
  {
    id: "3",
    title: "Downtown Loft with City Views",
    location: "New York, NY",
    price: 275,
    rating: 4.78,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=800&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    ],
    beds: 1,
    baths: 1,
    dates: "Aug 5-10",
  },
  {
    id: "4",
    title: "Beachfront Villa",
    location: "Malibu, California",
    price: 450,
    rating: 4.96,
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
      "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?w=800&q=80",
    ],
    beds: 4,
    baths: 3,
    dates: "Sep 15-22",
  },
  {
    id: "5",
    title: "Rustic Farmhouse",
    location: "Nashville, Tennessee",
    price: 195,
    rating: 4.89,
    images: [
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80",
      "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?w=800&q=80",
    ],
    beds: 3,
    baths: 2,
    dates: "Oct 1-7",
  },
  {
    id: "6",
    title: "Luxury Penthouse",
    location: "Chicago, Illinois",
    price: 320,
    rating: 4.91,
    images: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    ],
    beds: 2,
    baths: 2,
    dates: "Nov 12-18",
  },
  {
    id: "7",
    title: "Secluded Treehouse Retreat",
    location: "Portland, Oregon",
    price: 175,
    rating: 4.95,
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
      "https://images.unsplash.com/photo-1520251160641-de1fb8007822?w=800&q=80",
    ],
    beds: 1,
    baths: 1,
    dates: "Dec 5-10",
    isSaved: true,
  },
  {
    id: "8",
    title: "Historic Brownstone",
    location: "Boston, Massachusetts",
    price: 230,
    rating: 4.87,
    images: [
      "https://images.unsplash.com/photo-1501876725168-00c445821c9e?w=800&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    ],
    beds: 3,
    baths: 2,
    dates: "Jan 15-21",
  },
];

export default PropertyGrid;
