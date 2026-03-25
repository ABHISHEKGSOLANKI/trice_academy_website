import { ArrowRight, PhoneCall } from "lucide-react";
import Button from "../common/Button";
import Container from "../common/Container";

export default function CTA() {
  return (
    <section className="py-8">
      <Container>
        <div className="overflow-hidden rounded-[36px] bg-slate-950 px-6 py-10 text-white shadow-2xl shadow-slate-900/20 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-300">Ready to evaluate fit?</p>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Book a counselling call or free demo and choose the right batch with clarity.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                The next step should be specific: course fit, schedule fit, budget fit, and preparation level. Use the
                contact page to start that conversation instead of enrolling blindly.
              </p>
            </div>

            <div className="grid gap-4 rounded-[28px] bg-white/8 p-5 sm:grid-cols-2">
              <Button className="justify-center gap-2" to="/contact?intent=demo">
                Book Free Demo
                <ArrowRight size={16} />
              </Button>
              <Button className="justify-center gap-2" to="/contact" variant="secondary">
                <PhoneCall size={16} />
                Talk To Counsellor
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
