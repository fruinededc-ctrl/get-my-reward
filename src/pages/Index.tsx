import { Gift, Shield, Star, CheckCircle, Users, Award, Lock, ArrowRight } from "lucide-react";
import giftCardImage from "@/assets/gift-card.jpg";

const steps = [
  { icon: Users, title: "Enter Basic Info", desc: "Quick signup with your email" },
  { icon: CheckCircle, title: "Complete 3–5 Deals", desc: "Try partner offers to qualify" },
  { icon: Shield, title: "Get Verified", desc: "We confirm your eligibility" },
  { icon: Gift, title: "Receive $750 Reward", desc: "Your Amazon balance is sent" },
];

const testimonials = [
  { name: "Sarah M.", text: "I was skeptical but actually received my gift card after completing the steps!", rating: 5 },
  { name: "James R.", text: "Super easy process. Took about a week to get verified and receive my reward.", rating: 5 },
  { name: "Emily T.", text: "Followed the steps exactly and got my $750 Amazon balance. Very happy!", rating: 4 },
];

const CTA_URL = "https://giftclick.org/aff_c?offer_id=789&aff_id=175229";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-10 md:pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--cta)/0.08)] to-transparent pointer-events-none" />
        <div className="relative mx-auto max-w-lg text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--cta)/0.3)] bg-[hsl(var(--cta)/0.08)] px-4 py-1.5 text-sm font-medium text-[hsl(var(--cta))]">
            <Award className="h-4 w-4" />
            12,500+ Rewards Claimed
          </div>

          <img
            src={giftCardImage}
            alt="$750 Amazon Gift Card"
            className="mx-auto mb-8 w-full max-w-sm rounded-2xl shadow-xl ring-1 ring-border"
          />

          <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
            Claim Your <span className="text-[hsl(var(--cta))]">$750 Amazon</span> Gift Card Today
          </h1>

          <p className="mb-8 text-lg text-muted-foreground">
            Complete a few quick steps to qualify. Limited availability.
          </p>

          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[hsl(var(--cta))] px-8 py-4 text-lg font-bold text-[hsl(var(--cta-foreground))] shadow-lg shadow-[hsl(var(--cta)/0.3)] transition-all hover:shadow-xl hover:shadow-[hsl(var(--cta)/0.4)] hover:brightness-110 md:w-auto"
          >
            Claim My $750 Gift Card
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><CheckCircle className="h-4 w-4 text-green-500" /> Limited Time Offer</span>
            <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-green-500" /> Secure Process</span>
            <span className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-green-500" /> Verified Reward</span>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-foreground">
            How It Works
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="relative flex flex-col items-center rounded-xl border border-border bg-card p-5 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="absolute -top-3 left-4 flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--cta))] text-xs font-bold text-[hsl(var(--cta-foreground))]">
                  {i + 1}
                </span>
                <step.icon className="mb-3 h-8 w-8 text-[hsl(var(--cta))]" />
                <h3 className="mb-1 text-sm font-semibold text-foreground">{step.title}</h3>
                <p className="text-xs text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-foreground">
            What Others Are Saying
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-2 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[hsl(var(--cta))] text-[hsl(var(--cta))]" />
                  ))}
                </div>
                <p className="mb-3 text-sm text-muted-foreground">"{t.text}"</p>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="px-4 py-14 md:py-16">
        <div className="mx-auto flex max-w-md flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><Lock className="h-5 w-5" /> SSL Secure</span>
          <span className="flex items-center gap-2"><Shield className="h-5 w-5" /> Trusted Partners</span>
          <span className="flex items-center gap-2"><CheckCircle className="h-5 w-5" /> Privacy Protected</span>
        </div>
        <p className="mx-auto mt-6 max-w-lg text-center text-xs text-muted-foreground/70">
          This is a sponsored offer. Completion of promotional requirements is necessary to receive the reward. 
          Amazon.com is not a sponsor of this promotion. Amazon and the Amazon logo are trademarks of Amazon.com, Inc. 
          Available in selected countries — US, UK, AU, CA.
        </p>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-28 pt-4 md:pb-16">
        <div className="mx-auto max-w-md text-center">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[hsl(var(--cta))] px-8 py-4 text-lg font-bold text-[hsl(var(--cta-foreground))] shadow-lg shadow-[hsl(var(--cta)/0.3)] transition-all hover:shadow-xl hover:shadow-[hsl(var(--cta)/0.4)] hover:brightness-110"
          >
            Claim $750 Now
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 p-3 backdrop-blur-md md:hidden">
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[hsl(var(--cta))] px-6 py-3.5 text-base font-bold text-[hsl(var(--cta-foreground))] shadow-lg shadow-[hsl(var(--cta)/0.3)]"
        >
          Claim $750 Now
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
};

export default Index;
