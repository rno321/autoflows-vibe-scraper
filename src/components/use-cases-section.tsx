import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  Building, 
  Lightbulb, 
  Target,
  ArrowRight
} from "lucide-react";

const useCases = [
  {
    icon: TrendingUp,
    title: "Competitive Intelligence",
    description: "Monitor competitor pricing, product features, and marketing strategies in real-time.",
    tags: ["Pricing", "Features", "Marketing"],
    gradient: "bg-gradient-to-br from-accent/10 to-primary/10",
    iconColor: "text-accent"
  },
  {
    icon: Users,
    title: "Lead Generation",
    description: "Extract contact information and company data from business directories and social platforms.",
    tags: ["Contacts", "Companies", "Sales"],
    gradient: "bg-gradient-to-br from-primary/10 to-secondary/10",
    iconColor: "text-primary"
  },
  {
    icon: ShoppingCart,
    title: "Market Research",
    description: "Analyze customer sentiment, reviews, and market trends across multiple channels.",
    tags: ["Sentiment", "Reviews", "Trends"],
    gradient: "bg-gradient-to-br from-secondary/10 to-accent/10",
    iconColor: "text-secondary"
  },
  {
    icon: Building,
    title: "Brand Monitoring",
    description: "Track brand mentions, reputation, and customer feedback across the web.",
    tags: ["Mentions", "Reputation", "Feedback"],
    gradient: "bg-gradient-to-br from-accent/10 to-primary/10",
    iconColor: "text-accent"
  },
  {
    icon: Lightbulb,
    title: "Product Development",
    description: "Identify feature gaps and innovation opportunities from user discussions.",
    tags: ["Features", "Innovation", "Users"],
    gradient: "bg-gradient-to-br from-primary/10 to-secondary/10",
    iconColor: "text-primary"
  },
  {
    icon: Target,
    title: "Campaign Optimization",
    description: "Analyze ad performance and audience engagement across platforms.",
    tags: ["Ads", "Performance", "Audience"],
    gradient: "bg-gradient-to-br from-secondary/10 to-accent/10",
    iconColor: "text-secondary"
  }
];

const UseCasesSection = () => {
  return (
    <section id="use-cases" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Endless{" "}
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Possibilities</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From competitive analysis to lead generation, VibeScraper adapts to your go-to-market needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-luxury transition-all duration-500 border-border/50 hover:border-accent/50 cursor-pointer"
              >
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-xl ${useCase.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-6 w-6 ${useCase.iconColor}`} />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                    {useCase.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {useCase.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {useCase.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex} 
                        variant="secondary" 
                        className="bg-subtle text-subtle-foreground"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center text-accent group-hover:text-primary transition-colors">
                    <span className="text-sm font-medium">Learn more</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;