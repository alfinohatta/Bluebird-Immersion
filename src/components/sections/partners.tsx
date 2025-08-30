import Image from "next/image";

const partners = [
  { name: "Partner 1", logo: "https://placehold.co/150x60.png", hint: "company logo" },
  { name: "Partner 2", logo: "https://placehold.co/150x60.png", hint: "tech logo" },
  { name: "Partner 3", logo: "https://placehold.co/150x60.png", hint: "finance logo" },
  { name: "Partner 4", logo: "https://placehold.co/150x60.png", hint: "travel logo" },
  { name: "Partner 5", logo: "https://placehold.co/150x60.png", hint: "business logo" },
  { name: "Partner 6", logo: "https://placehold.co/150x60.png", hint: "corporate logo" },
];

export default function PartnersSection() {
  return (
    <section id="partners" className="py-12 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Valued Partners
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            We collaborate with industry leaders to deliver exceptional service and drive innovation.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {partners.map((partner) => (
            <div key={partner.name} className="grayscale transition-all hover:grayscale-0">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={150}
                height={60}
                className="object-contain"
                data-ai-hint={partner.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
