import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Senior Fleet Manager",
    location: "Jakarta, Indonesia",
    description: "Oversee the operations and maintenance of our extensive vehicle fleet to ensure safety and efficiency."
  },
  {
    title: "Logistics Coordinator",
    location: "Surabaya, Indonesia",
    description: "Manage and coordinate supply chain operations, from warehousing to final delivery."
  },
  {
    title: "Lead Software Engineer (Mobile)",
    location: "Remote",
    description: "Drive the development of our next-generation mobile applications for millions of users."
  },
  {
    title: "Customer Experience Specialist",
    location: "Bali, Indonesia",
    description: "Be the voice of Bluebird, providing world-class support to our valued customers."
  },
  {
    title: "Data Scientist, Mobility",
    location: "Jakarta, Indonesia",
    description: "Analyze transportation data to optimize routes, predict demand, and improve service efficiency."
  },
  {
    title: "Heavy Equipment Mechanic",
    location: "Cilegon, Banten",
    description: "Maintain and repair our fleet of heavy machinery, ensuring operational readiness for industrial projects."
  },
  {
    title: "Digital Marketing Manager",
    location: "Jakarta, Indonesia",
    description: "Lead our digital campaigns and grow our online presence across all platforms."
  },
  {
    title: "IT Support Specialist",
    location: "Bandung, Indonesia",
    description: "Provide technical assistance and support for our internal teams and operational systems."
  }
];

export default function CareersSection() {
  return (
    <section id="careers" className="py-12 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Join Our Team
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            Become a part of a dynamic team that's driving Indonesia forward. We're looking for passionate individuals to help us build the future of mobility and logistics.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 perspective-1000">
          {jobOpenings.map((job) => (
            <div key={job.title} className="perspective-1000">
              <Card className="flex flex-col hyper-realistic-3d h-full">
                <CardHeader>
                  <CardTitle>{job.title}</CardTitle>
                  <CardDescription>{job.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{job.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg">
            View All Openings
          </Button>
        </div>
      </div>
    </section>
  );
}
