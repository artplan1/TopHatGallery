import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isHovered ? "scale-105" : "scale-100"
          }`}
        />
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <Button
            variant="outline"
            className="bg-background/90 backdrop-blur-sm"
            data-testid={`button-view-${id}`}
          >
            Quick View
          </Button>
        </div>
      </div>
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-1" data-testid={`text-category-${id}`}>
          {category}
        </p>
        <h3 className="font-serif text-lg font-bold mb-2" data-testid={`text-name-${id}`}>
          {name}
        </h3>
        <p className="text-lg font-medium" data-testid={`text-price-${id}`}>
          ${price}
        </p>
      </div>
    </Card>
  );
}
