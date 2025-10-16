import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_image_with_model_68bab311.png";

export function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Premium handcrafted hat"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6">
          Timeless Elegance,
          <br />
          Handcrafted Heritage
        </h1>
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Each hat is a masterpiece, meticulously crafted using traditional techniques and the finest materials
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            variant="outline"
            className="bg-background/10 backdrop-blur-sm border-white/30 text-white hover:bg-background/20"
            data-testid="button-explore-collection"
          >
            Explore Collection
          </Button>
          <Button
            size="lg"
            className="bg-primary border border-primary-border"
            data-testid="button-learn-story"
          >
            Learn Our Story
          </Button>
        </div>
      </div>
    </section>
  );
}
