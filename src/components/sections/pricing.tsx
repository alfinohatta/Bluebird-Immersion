import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2 } from "lucide-react";

const pricingTiers = [
    {
      service: "Bluebird Taxi",
      rate: "Metered Fare",
      features: ["Standard sedan", "Available nationwide", "MyBluebird App booking", "24/7 Service"],
      idealFor: "Daily commutes & city travel",
    },
    {
      service: "Silverbird Executive",
      rate: "Starts from IDR 250k",
      features: ["Executive vehicles (MPV/Sedan)", "Professional driver", "Wi-Fi on board", "Priority booking"],
      idealFor: "Business meetings & airport transfers",
    },
    {
      service: "Goldenbird Limousine",
      rate: "By Request",
      features: ["Luxury fleet (Mercedes, Alphard)", "Personalized service", "Multi-language drivers", "Utmost privacy & comfort"],
      idealFor: "VIPs, special events & luxury tours",
    },
    {
      service: "Big Bird Bus Charter",
      rate: "Custom Quote",
      features: ["Varying capacities (10-59 seats)", "Experienced tour drivers", "Entertainment system", "Flexible itineraries"],
      idealFor: "Group tours, corporate outings & events",
    },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Transparent Pricing
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            Choose the service that fits your needs. Quality and reliability at every price point.
          </p>
        </div>
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Service</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Key Features</TableHead>
                <TableHead>Ideal For</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricingTiers.map((tier) => (
                <TableRow key={tier.service}>
                  <TableCell className="font-medium">{tier.service}</TableCell>
                  <TableCell>{tier.rate}</TableCell>
                  <TableCell>
                    <ul className="space-y-1">
                        {tier.features.map(feature => (
                            <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                  </TableCell>
                  <TableCell>{tier.idealFor}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline">Book Now</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
