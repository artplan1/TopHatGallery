import { ProductCard } from "../ProductCard";
import productImage from "@assets/generated_images/Tan_fedora_product_photo_220ba00b.png";

export default function ProductCardExample() {
  return (
    <ProductCard
      id="1"
      name="Classic Fedora"
      price={145}
      image={productImage}
      category="Felt Hats"
    />
  );
}
