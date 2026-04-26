import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is Maxroc?",
    a: "Maxroc is an end-to-end COD logistics and payouts platform for merchants selling in Latin America. We combine warehousing, fulfillment, last-mile delivery, Spanish order confirmation, COD collection, and settlements/payouts in one operating system.",
  },
  {
    q: "Which LATAM countries can I operate COD in with Maxroc?",
    a: "Maxroc operates COD logistics across 16 Latin American markets: Mexico, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, Panama, Colombia, Brazil, Argentina, Peru, Chile, Ecuador, Bolivia, Dominican Republic, and Puerto Rico — each with dedicated infrastructure for warehousing, fulfillment, last-mile delivery, and COD collection.",
  },
  {
    q: "Do you provide Spanish order confirmation and address validation?",
    a: "Yes. We run Spanish-speaking call-center confirmation to validate addresses, handle objections, and coordinate delivery time — a key lever to improve delivery rate and reduce RTO in COD operations.",
  },
  {
    q: "How does Maxroc reduce RTO in COD?",
    a: "We reduce RTO by combining Spanish confirmation, address validation, delivery coordination, last-mile performance monitoring, and COD-ready operational workflows from warehouse to courier.",
  },
  {
    q: "How do COD payouts, settlements, and reconciliation work?",
    a: "We collect COD locally, then run structured settlement cycles and payouts to merchants with reconciliation and reporting for clear visibility and predictable cash flow.",
  },
  {
    q: "What services does Maxroc include end-to-end?",
    a: "Warehousing, inventory management, picking & packing, last-mile shipping, Spanish call-center confirmation, COD collection, settlements/payouts, and operational support (SOPs, tracking, reporting).",
  },
];

const FAQ = () => (
  <section className="py-24 md:py-32">
    <div className="container">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            FAQ
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Frequently asked{" "}
            <span className="text-gradient-amber">questions</span>
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          className="mt-12 space-y-4"
        >
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-border bg-gradient-card px-6 shadow-card"
            >
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQ;
