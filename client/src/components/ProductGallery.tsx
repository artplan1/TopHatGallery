import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import fedoraImage from "@assets/generated_images/Tan_fedora_product_photo_220ba00b.png";
import trilbyImage from "@assets/generated_images/Black_trilby_hat_photo_583b7fca.png";
import panamaImage from "@assets/generated_images/Panama_straw_hat_photo_a5be2998.png";
import camelImage from "@assets/generated_images/Camel_women's_hat_photo_84b58dad.png";
import safariImage from "@assets/generated_images/Brown_safari_hat_photo_dad7f991.png";
import porkpieImage from "@assets/generated_images/Gray_porkpie_hat_photo_321c848e.png";
import bowlerImage from "@assets/generated_images/Navy_bowler_hat_photo_184276ed.png";
import flatCapImage from "@assets/generated_images/Olive_flat_cap_photo_613f3644.png";
import burgundyImage from "@assets/generated_images/Burgundy_fedora_photo_b928461f.png";

const products = [
  { id: "1", name: "Classic Fedora", price: 145, image: fedoraImage, category: "Felt Hats" },
  { id: "2", name: "Black Trilby", price: 125, image: trilbyImage, category: "Felt Hats" },
  { id: "3", name: "Panama Straw", price: 165, image: panamaImage, category: "Straw Hats" },
  { id: "4", name: "Camel Wide Brim", price: 155, image: camelImage, category: "Felt Hats" },
  { id: "5", name: "Safari Explorer", price: 135, image: safariImage, category: "Leather Hats" },
  { id: "6", name: "Gray Porkpie", price: 140, image: porkpieImage, category: "Felt Hats" },
  { id: "7", name: "Navy Bowler", price: 150, image: bowlerImage, category: "Felt Hats" },
  { id: "8", name: "Olive Flat Cap", price: 95, image: flatCapImage, category: "Tweed Hats" },
  { id: "9", name: "Burgundy Fedora", price: 155, image: burgundyImage, category: "Felt Hats" },
];

const categories = ["All", "Felt Hats", "Straw Hats", "Leather Hats", "Tweed Hats"];

export function ProductGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section id="shop" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4">
            Our Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our curated selection of premium handcrafted hats, each one a testament to timeless style and artisan quality
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              data-testid={`button-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
