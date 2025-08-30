import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Anya Geraldine",
    title: "Frequent Traveler",
    quote: "Bluebird is my go-to for getting around Jakarta. The app is seamless, and the drivers are always so professional and courteous. Silverbird is a lifesaver for airport trips!",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman portrait"
  },
  {
    name: "Budi Santoso",
    title: "Logistics Manager, PT Maju Jaya",
    quote: "We've relied on Iron Bird Logistics for years. Their reliability and real-time tracking have been instrumental in streamlining our supply chain. A truly dependable partner.",
    avatar: "https://placehold.co/100x100.png",
    hint: "man portrait"
  },
  {
    name: "Citra Lestari",
    title: "Event Organizer",
    quote: "Organizing a large corporate retreat was made so much easier with Big Bird. Their team was accommodating, and the buses were clean and comfortable. Highly recommended!",
    avatar: "https://placehold.co/100x100.png",
    hint: "professional woman"
  },
  {
    name: "Rina Sari",
    title: "Online Shop Owner",
    quote: "Bluebird Kirim has been a game-changer for my small business. Deliveries are fast, reliable, and my customers are always happy. The tracking feature gives me peace of mind.",
    avatar: "https://placehold.co/100x100.png",
    hint: "smiling woman"
  },
  {
    name: "David Lee",
    title: "Tourist from Singapore",
    quote: "We used Goldenbird for our anniversary dinner in Bali, and it was pure luxury. The chauffeur was incredibly professional, and the car was immaculate. It made our special night unforgettable.",
    avatar: "https://placehold.co/100x100.png",
    hint: "man on vacation"
  },
  {
    name: "Michael Chen",
    title: "Expat Resident",
    quote: "As someone new to the city, Bluebird has been my trusted choice for safe and reliable transport. I never have to worry about haggling or getting lost. It's an essential service for me.",
    avatar: "https://placehold.co/100x100.png",
    hint: "man in city"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Our Customers Say
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            Millions of passengers and partners trust us every month. Here's what some of them have to say.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 perspective-1000">
          {testimonials.map((testimonial) => (
             <div key={testimonial.name} className="perspective-1000">
              <Card className="hyper-realistic-3d h-full">
                <CardContent className="pt-6">
                  <blockquote className="space-y-4">
                    <p className="text-lg italic">"{testimonial.quote}"</p>
                    <footer className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </footer>
                  </blockquote>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
