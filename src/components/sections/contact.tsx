import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Twitter, Facebook, Instagram } from "lucide-react";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 lg:py-24">
      <div className="container mx-auto grid items-center justify-center gap-8 px-4 text-center md:grid-cols-2 md:text-left">
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Get in Touch
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have a question or need support? We're here to help. Reach out to us through any of our channels, or follow us on social media to stay updated.
            </p>
          </div>
          <div className="space-y-4 text-lg">
            <div className="flex items-center justify-center gap-4 md:justify-start">
              <Phone className="h-6 w-6 text-primary" />
              <span>(021) 798-9000 (24/7)</span>
            </div>
            <div className="flex items-center justify-center gap-4 md:justify-start">
              <Mail className="h-6 w-6 text-primary" />
              <span>customercare@bluebirdgroup.com</span>
            </div>
            <div className="flex items-center justify-center gap-4 md:justify-start">
              <MapPin className="h-6 w-6 text-primary" />
              <span>Jl. Mampang Prapatan Raya No. 60, Jakarta Selatan</span>
            </div>
          </div>
          <div className="flex justify-center gap-6 md:justify-start">
            <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
              <Twitter className="h-7 w-7" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
              <Facebook className="h-7 w-7" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
              <Instagram className="h-7 w-7" />
              <span className="sr-only">Instagram</span>
            </Link>
          </div>
        </div>
        <div className="w-full max-w-md space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Your Name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Your message..." className="min-h-[120px]" />
            </div>
            <Button type="submit" className="w-full">
              Send Message
            </Button>
        </div>
      </div>
    </section>
  );
}
