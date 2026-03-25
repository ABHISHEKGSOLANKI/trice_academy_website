import { useState } from "react";
import { ChevronDown } from "lucide-react";
import faqs from "../../data/faqData";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-8">
      <Container>
        <div className="section-shell px-6 py-10 sm:px-8">
          <SectionTitle
            description="The common questions below address how Trice handles delivery, demos, course support, and learning access."
            eyebrow="FAQ"
            title="Answers before you enroll."
          />
          <div className="mt-10 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = index === openIndex;
              return (
                <div key={faq.question} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white">
                  <button
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    type="button"
                  >
                    <span className="text-base font-semibold text-slate-950">{faq.question}</span>
                    <ChevronDown className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`} size={18} />
                  </button>
                  {isOpen ? <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{faq.answer}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
