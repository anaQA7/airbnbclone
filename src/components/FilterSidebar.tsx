import React, { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  onApplyFilters?: (filters: FilterOptions) => void;
  onClearFilters?: () => void;
}

interface FilterOptions {
  dateRange: { from: Date | undefined; to: Date | undefined };
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
}

const propertyTypeOptions = [
  { id: "house", label: "House" },
  { id: "apartment", label: "Apartment" },
  { id: "guesthouse", label: "Guesthouse" },
  { id: "hotel", label: "Hotel" },
  { id: "cabin", label: "Cabin" },
];

const amenityOptions = [
  { id: "wifi", label: "Wifi" },
  { id: "kitchen", label: "Kitchen" },
  { id: "washer", label: "Washer" },
  { id: "dryer", label: "Dryer" },
  { id: "ac", label: "Air conditioning" },
  { id: "heating", label: "Heating" },
  { id: "pool", label: "Pool" },
  { id: "hottub", label: "Hot tub" },
  { id: "parking", label: "Free parking" },
];

const FilterSidebar = ({
  onApplyFilters = () => {},
  onClearFilters = () => {},
}: FilterSidebarProps) => {
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 500]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>(
    [],
  );
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const handlePropertyTypeChange = (propertyType: string) => {
    setSelectedPropertyTypes((prev) =>
      prev.includes(propertyType)
        ? prev.filter((type) => type !== propertyType)
        : [...prev, propertyType],
    );
  };

  const handleAmenityChange = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity],
    );
  };

  const handleApplyFilters = () => {
    onApplyFilters({
      dateRange,
      priceRange,
      propertyTypes: selectedPropertyTypes,
      amenities: selectedAmenities,
    });
  };

  const handleClearFilters = () => {
    setDateRange({ from: undefined, to: undefined });
    setPriceRange([50, 500]);
    setSelectedPropertyTypes([]);
    setSelectedAmenities([]);
    onClearFilters();
  };

  return (
    <div className="w-full max-w-xs h-full overflow-y-auto p-4 border-r bg-background">
      <h2 className="text-xl font-semibold mb-4 bg-blue-500">Filters</h2>

      {/* Date Range */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-2">Dates</h3>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "LLL dd, y")} -{" "}
                    {format(dateRange.to, "LLL dd, y")}
                  </>
                ) : (
                  format(dateRange.from, "LLL dd, y")
                )
              ) : (
                <span>Select dates</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange.from}
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </div>

      <Separator className="my-4" />

      {/* Price Range */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <h3 className="text-sm font-medium">Price range</h3>
          <span className="text-sm">
            ${priceRange[0]} - ${priceRange[1]}
          </span>
        </div>
        <Slider
          defaultValue={priceRange}
          min={0}
          max={1000}
          step={10}
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as [number, number])}
          className="my-4"
        />
        <div className="flex justify-between">
          <span className="text-xs text-muted-foreground">$0</span>
          <span className="text-xs text-muted-foreground">$1000+</span>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Property Types */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-2">Property type</h3>
        <div className="space-y-2">
          {propertyTypeOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox
                id={`property-${option.id}`}
                checked={selectedPropertyTypes.includes(option.id)}
                onCheckedChange={() => handlePropertyTypeChange(option.id)}
              />
              <Label
                htmlFor={`property-${option.id}`}
                className="text-sm font-normal"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-4" />

      {/* Amenities */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-2">Amenities</h3>
        <div className="space-y-2">
          {amenityOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox
                id={`amenity-${option.id}`}
                checked={selectedAmenities.includes(option.id)}
                onCheckedChange={() => handleAmenityChange(option.id)}
              />
              <Label
                htmlFor={`amenity-${option.id}`}
                className="text-sm font-normal"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 mt-6">
        <Button
          variant="outline"
          className="flex-1"
          onClick={handleClearFilters}
        >
          Clear all
        </Button>
        <Button className="flex-1" onClick={handleApplyFilters}>
          Apply
        </Button>
      </div>
    </div>
  );
};

export default FilterSidebar;
