import giftCardImage from "@/assets/gift-card.jpg";

const steps = [
  "Click the button below",
  "Enter your email & basic info",
  "Complete 3 to 5 required deals",
  "Receive your reward once verified",
];

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md text-center">
        <img
          src={giftCardImage}
          alt="Reward card"
          className="mx-auto mb-8 w-full max-w-xs rounded-xl shadow-md"
        />

        <h1 className="mb-6 text-2xl font-semibold text-foreground">
          Follow these steps to receive your reward
        </h1>

        <ol className="mb-8 space-y-4 text-left">
          {steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                {i + 1}
              </span>
              <span className="pt-0.5 text-foreground">{step}</span>
            </li>
          ))}
        </ol>

        <a
          href="https://giftclick.org/aff_c?offer_id=789&aff_id=175229"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full rounded-lg bg-primary px-6 py-4 text-lg font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Get Started
        </a>

        <p className="mt-4 text-sm text-muted-foreground">
          Available in selected countries — US, UK, AU, CA
        </p>
      </div>
    </div>
  );
};

export default Index;
