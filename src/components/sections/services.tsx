import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Container, Bus, Ship, Building, HardHat } from "lucide-react";
import Image from "next/image";

const services = [
  {
    icon: <Car className="h-10 w-10 text-primary" />,
    title: "Taxis & Rentals",
    description: "Reliable and comfortable transportation with our iconic Bluebird taxis, Silverbird executive cars, and Goldenbird limousines.",
    image: "https://placehold.co/400x300.png",
    hint: "blue taxi",
  },
  {
    icon: <Bus className="h-10 w-10 text-primary" />,
    title: "Bus Charters",
    description: "Big Bird offers a range of buses for tourism, corporate events, and private charters with professional drivers.",
    image: "https://placehold.co/400x300.png",
    hint: "charter bus",
  },
  {
    icon: <Ship className="h-10 w-10 text-primary" />,
    title: "Logistics",
    description: "Iron Bird Logistics provides end-to-end supply chain solutions, including warehousing, freight, and distribution.",
    image: "https://placehold.co/400x300.png",
    hint: "cargo ship",
  },
  {
    icon: <Container className="h-10 w-10 text-primary" />,
    title: "Containers",
    description: "Secure and efficient container services for shipping and storage, ensuring your goods are safe and sound.",
    image: "https://placehold.co/400x300.png",
    hint: "shipping containers",
  },
  {
    icon: <HardHat className="h-10 w-10 text-primary" />,
    title: "Heavy Equipment",
    description: "Specialized solutions for heavy equipment rental and transportation for construction and industrial projects.",
    image: "https://placehold.co/400x300.png",
    hint: "construction excavator",
  },
  {
    icon: <Building className="h-10 w-10 text-primary" />,
    title: "Property & IT",
    description: "Developing properties and providing innovative IT solutions that support our core businesses and partners.",
    image: "https://placehold.co/400x300.png",
    hint: "modern office",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Comprehensive Services
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            From personal mobility to large-scale industrial solutions, Bluebird Group caters to all your needs.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 perspective-1000">
          {services.map((service, index) => (
            <div key={service.title} className="perspective-1000">
              <Card className="overflow-hidden hyper-realistic-3d h-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={400}
                  height={300}
                  className="h-48 w-full object-cover"
                  data-ai-hint={service.hint}
                />
                <CardHeader className="flex flex-row items-start gap-4">
                  {service.icon}
                  <div className="flex-1">
                    <CardTitle>{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
