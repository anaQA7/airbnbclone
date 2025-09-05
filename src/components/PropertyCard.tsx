import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface PropertyCardProps {
  id?: string;
  images?: string[];
  title?: string;
  location?: string;
  price?: number;
  rating?: number;
  dates?: string;
  isSaved?: boolean;
  onSave?: (id: string) => void;
  onClick?: (id: string) => void;
}

const PropertyCard = ({
  id = "1",
  images = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
  ],
  title = "Modern Apartment with Ocean View",
  location = "Miami, Florida",
  price = 120,
  rating = 4.8,
  dates = "May 15-20",
  isSaved = false,
  onSave = () => {},
  onClick = () => {},
}: PropertyCardProps) => {
  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSave(id);
  };

  const handleCardClick = () => {
    onClick(id);
  };

  return (
    <Card
      className="w-full max-w-[280px] overflow-hidden bg-white hover:shadow-md transition-shadow duration-300 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative">
        <Carousel className="w-full">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                <AspectRatio ratio={4 / 3}>
                  <img
                    src={image}
                    alt={`${title} - image ${index + 1}`}
                    className="object-cover w-full h-full rounded-t-lg"
                  />
                </AspectRatio>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 h-8 w-8" />
          <CarouselNext className="right-2 h-8 w-8" />
        </Carousel>

        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white rounded-full z-10"
          onClick={handleSaveClick}
        >
          <Heart
            className={isSaved ? "fill-red-500 text-red-500" : "text-gray-600"}
            size={20}
          />
        </Button>
      </div>

      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-base line-clamp-1">{title}</h3>
          <div className="flex items-center gap-1">
            <span className="text-sm">★</span>
            <span className="text-sm">{rating}</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm mb-1">{location}</p>
        <p className="text-gray-500 text-sm mb-3">{dates}</p>

        <div className="flex items-center justify-between">
          <p className="font-semibold">
            ${price} <span className="font-normal">night</span>
          </p>
          <Badge variant="outline" className="text-xs bg-gray-100">
            Superhost
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
