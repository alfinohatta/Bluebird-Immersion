import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const vehicles = [
  { name: 'Regular Taxi', image: 'https://placehold.co/600x400.png', hint: 'blue sedan' },
  { name: 'Silverbird Executive', image: 'https://placehold.co/600x400.png', hint: 'black luxury sedan' },
  { name: 'Goldenbird Limousine', image: 'https://placehold.co/600x400.png', hint: 'white limousine' },
  { name: 'Big Bird Bus Charter', image: 'https://placehold.co/600x400.png', hint: 'tourist bus' },
  { name: 'Iron Bird Logistics Truck', image: 'https://placehold.co/600x400.png', hint: 'cargo truck' },
  { name: 'Heavy Equipment Transporter', image: 'https://placehold.co/600x400.png', hint: 'heavy equipment' },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Diverse Fleet
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            Explore our collection of vehicles, tailored for every need. From everyday travel to luxury transport and heavy-duty logistics.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {vehicles.map((vehicle, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4 perspective-1000">
                  <Card className="transition-all duration-300 ease-in-out hover:shadow-xl transform-style-preserve-3d hyper-realistic-3d">
                    <CardContent className="flex aspect-video flex-col items-center justify-center p-0">
                      <Image
                        src={vehicle.image}
                        alt={vehicle.name}
                        width={600}
                        height={400}
                        className="rounded-t-lg object-cover"
                        data-ai-hint={vehicle.hint}
                      />
                       <div className="w-full p-4">
                        <h3 className="text-lg font-semibold">{vehicle.name}</h3>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
