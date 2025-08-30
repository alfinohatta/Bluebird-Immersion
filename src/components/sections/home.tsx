import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HomeSection() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Bluebird Immersion: The Future of Mobility
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Experience the world of Bluebird Group like never before. From taxis and logistics to heavy equipment, discover our commitment to quality service through interactive 3D animations.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#services">
                  Explore Our Services <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#contact">Contact Us</Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center perspective-1000">
            <Card className="w-full max-w-lg overflow-hidden rounded-lg hyper-realistic-3d">
              <CardContent className="p-0">
                <Image
                  src="https://placehold.co/600x400.png"
                  alt="3D Model of a Bluebird Taxi"
                  width={600}
                  height={400}
                  className="aspect-video w-full object-cover"
                  data-ai-hint="blue taxi"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">Interactive 3D Model</h3>
                  <p className="text-sm text-muted-foreground">Hover to interact with our iconic taxi.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
