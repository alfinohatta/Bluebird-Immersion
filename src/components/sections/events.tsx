import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    title: "Annual Bluebird Charity Run",
    date: "August 17, 2024",
    location: "GBK Stadium, Jakarta",
    description: "Join us for our annual charity run to support local communities. All proceeds go to educational foundations."
  },
  {
    title: "Logistics & Supply Chain Expo",
    date: "September 5-7, 2024",
    location: "JIExpo Kemayoran, Jakarta",
    description: "Visit our booth at the largest logistics expo in Indonesia to see our latest innovations in supply chain management."
  },
  {
    title: "Bluebird Driver Awards 2024",
    date: "October 22, 2024",
    location: "Bluebird Group Head Office",
    description: "An evening to celebrate and award our most outstanding and dedicated drivers for their service excellence."
  },
  {
    title: "Digital Transformation Summit",
    date: "November 12, 2024",
    location: "The Ritz-Carlton, Jakarta",
    description: "Explore the future of mobility with our tech leaders, discussing AI, IoT, and big data in transportation."
  },
  {
    title: "Sustainable Mobility Forum",
    date: "December 5, 2024",
    location: "Bali International Convention Centre",
    description: "A forum on green transportation solutions, featuring our new electric vehicle fleet and eco-friendly initiatives."
  },
  {
    title: "New Year's Eve Fleet Parade",
    date: "December 31, 2024",
    location: "Sudirman Street, Jakarta",
    description: "Celebrate the new year with a spectacular parade of our diverse fleet, from classic taxis to modern EVs."
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="w-full py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Upcoming Events
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            Stay updated with our latest events, from community gatherings to industry exhibitions.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 perspective-1000">
          {events.map((event) => (
             <div key={event.title} className="perspective-1000">
              <Card className="w-full hyper-realistic-3d h-full">
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <div className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{event.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
