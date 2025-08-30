import Image from "next/image";
import { Card } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <section id="about" className="py-12 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              More Than Just a Taxi Company
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              To many citizens of Jakarta and other big cities in Indonesia, Bluebird Group isn’t just a taxi company, but a part of their lifestyle. By serving millions of passengers every month, we have extended our services, from taxis to limousines and car rentals, bus charters, logistics, industry, property, IT, supporting services, and heavy equipment.
            </p>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Listed on the Indonesia Stock Exchange since November 5, 2014, we are committed to always keeping our service quality in every business that we do. Now Bluebird Group’s services can be enjoyed not only in Jakarta but also in other cities and at the hearts of business and tourism spots across the nation.
            </p>
          </div>
          <div className="perspective-1000">
            <Card className="overflow-hidden rounded-lg hyper-realistic-3d">
              <Image
                src="https://placehold.co/600x600.png"
                alt="Bluebird Group headquarters"
                width={600}
                height={600}
                className="aspect-square w-full object-cover"
                data-ai-hint="modern building"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
