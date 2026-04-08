import { Gift, Shield, Star, CheckCircle, Users, Lock, ArrowRight, Zap } from "lucide-react";
import giftCardImage from "@/assets/gift-card.jpg";

const steps = [
  { icon: Users, title: "Sign Up", desc: "Enter your email and basic details" },
  { icon: Zap, title: "Complete Deals", desc: "Finish 3–5 qualifying partner offers" },
  { icon: Shield, title: "Get Verified", desc: "We confirm your eligibility" },
  { icon: Gift, title: "Get Rewarded", desc: "Receive your $750 Amazon balance" },
];

const testimonials = [
  { name: "Sarah M.", location: "Texas, US", text: "Was skeptical at first, but I actually received my gift card. The process was straightforward.", rating: 5 },
  { name: "James R.", location: "London, UK", text: "Took about a week to get verified. Super easy and the reward came through as promised.", rating: 5 },
  { name: "Emily T.", location: "Sydney, AU", text: "Followed every step and got my $750 balance. Genuinely impressed with how smooth it was.", rating: 5 },
];

const CTA_URL = "https://giftclick.org/aff_c?offer_id=789&aff_id=175229";

const CtaButton = ({ className = "", children }: { className?: string; children: React.ReactNode }) => (
  <a
    href={CTA_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-[hsl(28_90%_58%)] to-[hsl(var(--cta))] px-8 py-4 text-lg font-bold text-[hsl(var(--cta-foreground))] shadow-[0_0_40px_hsl(var(--cta)/0.25),0_4px_16px_hsl(var(--cta)/0.3)] transition-all duration-300 hover:shadow-[0_0_60px_hsl(var(--cta)/0.35),0_8px_24px_hsl(var(--cta)/0.4)] hover:brightness-110 ${className}`}
  >
    {children}
    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
  </a>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,hsl(var(--cta)/0.06)_0%,transparent_70%)]" />
      </div>

      {/* Hero */}
      <section className="relative z-10 px-4 pb-20 pt-12 md:pt-20">
        <div className="mx-auto max-w-2xl text-center">
          {/* Social proof badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--cta)/0.2)] bg-[hsl(var(--cta)/0.06)] px-5 py-2 text-sm font-medium text-[hsl(var(--cta))]">
            <span className="flex h-2 w-2 rounded-full bg-[hsl(var(--success))]">
              <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-[hsl(var(--success)/0.6)]" />
            </span>
            12,500+ rewards claimed this month
          </div>

          {/* Gift card image */}
          <div className="relative mx-auto mb-10 max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse,hsl(var(--cta)/0.12)_0%,transparent_70%)]" />
            <img
              src={giftCardImage}
              alt="$750 Amazon Gift Card"
              width={800}
              height={512}
              className="relative mx-auto w-full rounded-2xl shadow-2xl shadow-[hsl(0_0%_0%/0.5)]"
            />
          </div>

          {/* Headline */}
          <h1 className="mb-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-foreground md:text-5xl">
            Claim Your{" "}
            <span className="bg-gradient-to-r from-[hsl(28_90%_58%)] to-[hsl(var(--cta))] bg-clip-text text-transparent">
              $750 Amazon
            </span>{" "}
            Gift Card
          </h1>

          <p className="mx-auto mb-10 max-w-md text-lg leading-relaxed text-muted-foreground">
            Complete a few simple steps to qualify for your reward. Thousands of users have already claimed theirs.
          </p>

          {/* CTA */}
          <CtaButton className="w-full md:w-auto">
            Claim My $750 Gift Card
          </CtaButton>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-[hsl(var(--success))]" /> Verified Reward
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-[hsl(var(--success))]" /> Secure Process
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-[hsl(var(--success))]" /> SSL Protected
            </span>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Steps */}
      <section className="relative z-10 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-[hsl(var(--cta))]">
            Simple Process
          </p>
          <h2 className="mb-4 text-center text-3xl font-bold text-foreground md:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mb-14 max-w-md text-center text-muted-foreground">
            Four straightforward steps between you and your $750 Amazon gift card.
          </p>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="group relative flex flex-col items-center rounded-2xl border border-border bg-[hsl(var(--surface))] p-6 text-center transition-all duration-300 hover:border-[hsl(var(--cta)/0.3)] hover:shadow-[0_0_30px_hsl(var(--cta)/0.08)]"
              >
                <span className="absolute -top-3 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--cta))] text-xs font-bold text-[hsl(var(--cta-foreground))]">
                  {i + 1}
                </span>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[hsl(var(--cta)/0.1)]">
                  <step.icon className="h-6 w-6 text-[hsl(var(--cta))]" />
                </div>
                <h3 className="mb-1.5 text-sm font-bold text-foreground">{step.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Social Proof */}
      <section className="relative z-10 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-[hsl(var(--cta))]">
            Real Results
          </p>
          <h2 className="mb-4 text-center text-3xl font-bold text-foreground md:text-4xl">
            Trusted by Thousands
          </h2>
          <p className="mx-auto mb-14 max-w-md text-center text-muted-foreground">
            See what verified users are saying about their experience.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex flex-col rounded-2xl border border-border bg-[hsl(var(--surface))] p-6 transition-all duration-300 hover:border-[hsl(var(--cta)/0.2)]"
              >
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[hsl(var(--cta))] text-[hsl(var(--cta))]" />
                  ))}
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-[hsl(var(--surface-foreground))]">
                  "{t.text}"
                </p>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Trust & Final CTA */}
      <section className="relative z-10 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
            Ready to Claim Your Reward?
          </h2>
          <p className="mb-10 text-muted-foreground">
            Join thousands of verified users who have already received their $750 Amazon gift card.
          </p>

          <CtaButton className="w-full md:w-auto">
            Claim $750 Now
          </CtaButton>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2 rounded-lg border border-border bg-[hsl(var(--surface))] px-4 py-2">
              <Lock className="h-4 w-4" /> SSL Secure
            </span>
            <span className="flex items-center gap-2 rounded-lg border border-border bg-[hsl(var(--surface))] px-4 py-2">
              <Shield className="h-4 w-4" /> Trusted Partners
            </span>
            <span className="flex items-center gap-2 rounded-lg border border-border bg-[hsl(var(--surface))] px-4 py-2">
              <CheckCircle className="h-4 w-4" /> Privacy Protected
            </span>
          </div>
        </div>
      </section>

      {/* Footer disclaimer */}
      <footer className="relative z-10 border-t border-border px-4 py-8">
        <p className="mx-auto max-w-xl text-center text-xs leading-relaxed text-muted-foreground/60">
          This is a sponsored offer. Completion of promotional requirements is necessary to receive the reward.
          Amazon.com is not a sponsor of this promotion. Amazon and the Amazon logo are trademarks of Amazon.com, Inc.
          Available in selected countries — US, UK, AU, CA. Terms and conditions apply.
        </p>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/90 p-3 backdrop-blur-xl md:hidden">
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[hsl(28_90%_58%)] to-[hsl(var(--cta))] px-6 py-3.5 text-base font-bold text-[hsl(var(--cta-foreground))] shadow-[0_0_30px_hsl(var(--cta)/0.25)]"
        >
          Claim $750 Now
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>

      {/* Bottom spacer for sticky CTA on mobile */}
      <div className="h-20 md:hidden" />
    </div>
  );
};

export default Index;
