import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I book a Bluebird taxi?",
    answer: "You can easily book a taxi through our MyBluebird mobile application, available on iOS and Android. You can also book via phone call or hail a taxi on the street in areas we operate."
  },
  {
    question: "What is Bluebird Kirim?",
    answer: "Bluebird Kirim is our instant package delivery service. You can send documents or packages quickly and securely using our trusted taxi fleet through the MyBluebird app."
  },
  {
    question: "Are your vehicles wheelchair accessible?",
    answer: "We offer wheelchair-accessible vehicles in select service areas. Please specify your needs when booking through the MyBluebird app or by calling our customer service to ensure availability."
  },
  {
    question: "What services are included in Goldenbird limousine rental?",
    answer: "Our Goldenbird service provides luxury vehicles with a professional driver. It's perfect for airport transfers, special events, or corporate travel. The service can be booked by the hour or for a full day."
  },
  {
    question: "Can I pay with a credit card in the taxi?",
    answer: "Yes, all our taxis are equipped with electronic data capture (EDC) machines for credit and debit card payments. We also support various digital payment methods through the MyBluebird app."
  },
  {
    question: "Does Iron Bird Logistics handle international shipping?",
    answer: "Yes, Iron Bird Logistics provides comprehensive logistics solutions, including domestic and international freight forwarding, warehousing, and supply chain management. Contact our team for a custom quote."
  },
  {
    question: "What areas do your bus charters (Big Bird) cover?",
    answer: "Big Bird bus charters are available for various destinations across Java, Bali, and Sumatra. We cater to tourism, corporate outings, and private events. Our fleet ranges from small vans to large capacity buses."
  },
  {
    question: "Is the price on the app fixed?",
    answer: "Yes, for services like Bluebird Kirim (package delivery) and fixed-price travel options, the price shown in the app is the final price you pay. For regular taxi services, the fare is based on the meter."
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 lg:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            Find answers to common questions about our services and operations.
          </p>
        </div>
        <Accordion type="single" collapsible className="mx-auto w-full max-w-3xl">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
