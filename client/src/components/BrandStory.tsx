import lifestyleImage from "@assets/generated_images/Lifestyle_editorial_photo_74183e8a.png";

export function BrandStory() {
  return (
    <section id="story" className="py-16 sm:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-3 order-2 md:order-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-6">
              A Legacy of Craftsmanship
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-foreground/80 leading-relaxed">
              <p>
                For over three generations, we've been crafting hats that stand the test of time. Our journey began in a small workshop where every stitch told a story, every crease held meaning.
              </p>
              <p>
                Today, we continue that legacy with the same dedication to quality and attention to detail that defined our founders. Each hat that leaves our workshop carries with it decades of accumulated knowledge and an unwavering commitment to excellence.
              </p>
              <p className="text-xl sm:text-2xl font-serif italic text-primary mt-8">
                "A hat is not just an accessory—it's a statement of character, a reflection of style, and a piece of wearable art."
              </p>
              <p className="text-muted-foreground">
                — Master Hatter, Artisan Hats
              </p>
            </div>
          </div>
          <div className="md:col-span-2 order-1 md:order-2">
            <img
              src={lifestyleImage}
              alt="Premium hat lifestyle"
              className="w-full h-auto rounded-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
