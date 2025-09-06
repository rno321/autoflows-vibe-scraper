import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, Building, Crown } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started",
    price: "$29",
    period: "month",
    icon: Zap,
    popular: false,
    features: [
      "10,000 data points/month",
      "Basic AI extraction",
      "Standard support",
      "API access",
      "Data export (CSV, JSON)",
      "1 team member"
    ],
    gradient: "from-accent/10 to-primary/5",
    buttonVariant: "outline" as const
  },
  {
    name: "Professional",
    description: "For growing teams with advanced needs",
    price: "$99",
    period: "month",
    icon: Building,
    popular: true,
    features: [
      "100,000 data points/month",
      "Advanced AI extraction",
      "Priority support",
      "Full API access",
      "All export formats",
      "5 team members",
      "Custom workflows",
      "Sentiment analysis",
      "Real-time monitoring"
    ],
    gradient: "from-primary/10 to-secondary/10",
    buttonVariant: "default" as const
  },
  {
    name: "Enterprise",
    description: "Custom solutions for large organizations",
    price: "Custom",
    period: "contact us",
    icon: Crown,
    popular: false,
    features: [
      "Unlimited data points",
      "Custom AI models",
      "Dedicated support",
      "White-label solution",
      "Enterprise integrations",
      "Unlimited team members",
      "Custom data pipelines",
      "Advanced analytics",
      "SLA guarantees",
      "On-premise deployment"
    ],
    gradient: "from-secondary/10 to-accent/5",
    buttonVariant: "outline" as const
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Simple,{" "}
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Transparent</span>{" "}
            Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
          
          {/* Pricing Toggle */}
          <div className="inline-flex items-center bg-card rounded-xl p-1 shadow-card">
            <Button variant="default" size="sm" className="rounded-lg">
              Monthly
            </Button>
            <Button variant="ghost" size="sm" className="rounded-lg">
              Annual (Save 20%)
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <Card 
                key={index}
                className={`relative overflow-hidden transition-all duration-500 ${
                  plan.popular 
                    ? "ring-2 ring-accent/50 shadow-luxury scale-105" 
                    : "hover:shadow-card border-border/50 hover:border-accent/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-ocean text-primary-foreground text-center py-2 text-sm font-medium">
                    <Star className="inline h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                )}

                <CardHeader className={`text-center ${plan.popular ? "pt-12" : "pt-6"}`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <p className="text-muted-foreground">{plan.description}</p>
                  
                  <div className="mt-4">
                    <div className="flex items-end justify-center">
                      <span className="text-4xl font-bold">${plan.price}</span>
                      {plan.period !== "contact us" && (
                        <span className="text-muted-foreground ml-1">/{plan.period}</span>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="px-6 pb-8">
                  <Button 
                    className={`w-full mb-6 ${
                      plan.popular 
                        ? "bg-gradient-ocean hover:shadow-glow" 
                        : ""
                    }`}
                    variant={plan.buttonVariant}
                    size="lg"
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                  </Button>

                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Check className="h-4 w-4 text-accent flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* FAQ Notice */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Questions about pricing? We're here to help.
          </p>
          <Button variant="outline" size="lg">
            Contact Sales Team
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;