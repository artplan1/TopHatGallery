import { Card } from "@/components/ui/card";
import workshopImage from "@assets/generated_images/Hat-making_workshop_scene_78e363eb.png";
import textureImage from "@assets/generated_images/Material_texture_close-up_5f177743.png";
import lifestyleImage from "@assets/generated_images/Lifestyle_editorial_photo_74183e8a.png";

const craftPillars = [
  {
    id: "materials",
    title: "Premium Materials",
    description: "We source only the finest wool felt, straw, and leather from trusted suppliers around the world. Each material is carefully selected for its quality, durability, and beauty.",
    image: textureImage,
  },
  {
    id: "process",
    title: "Traditional Process",
    description: "Our hat-making process honors time-tested techniques passed down through generations. From blocking to finishing, every step is performed with meticulous attention to detail.",
    image: workshopImage,
  },
  {
    id: "artisans",
    title: "Master Artisans",
    description: "Each hat is crafted by skilled artisans who have dedicated years to perfecting their craft. Their expertise ensures every piece meets our exacting standards of excellence.",
    image: lifestyleImage,
  },
];

export function CraftSection() {
  return (
    <section id="craft" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4">
            The Art of Hat Making
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the craftsmanship, materials, and dedication that goes into every hat we create
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {craftPillars.map((pillar) => (
            <Card key={pillar.id} className="overflow-hidden" data-testid={`card-craft-${pillar.id}`}>
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl sm:text-2xl font-serif font-bold mb-3">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
