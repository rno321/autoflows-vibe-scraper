import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Zap, 
  Shield, 
  Globe, 
  Database, 
  Code,
  Clock,
  Users,
  CheckCircle2
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Extraction",
    description: "Advanced machine learning algorithms that understand context and extract meaningful data from any website structure.",
    benefits: ["Natural language processing", "Pattern recognition", "Auto-adaptation"],
    gradient: "from-accent to-primary"
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Parallel processing and smart caching ensure your data is extracted and delivered in seconds, not hours.",
    benefits: ["Parallel processing", "Smart caching", "Real-time updates"],
    gradient: "from-primary to-secondary"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance with GDPR, CCPA, and SOC 2 standards protect your data.",
    benefits: ["End-to-end encryption", "GDPR compliant", "SOC 2 certified"],
    gradient: "from-secondary to-accent"
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Distributed infrastructure across 50+ regions ensures reliable access to any website, anywhere.",
    benefits: ["50+ global regions", "99.9% uptime SLA", "Auto-failover"],
    gradient: "from-accent to-primary"
  },
  {
    icon: Database,
    title: "Smart Data Pipeline",
    description: "Automated data cleaning, deduplication, and enrichment with seamless integration to your existing tools.",
    benefits: ["Auto data cleaning", "Deduplication", "API integrations"],
    gradient: "from-primary to-secondary"
  },
  {
    icon: Code,
    title: "No-Code & Pro-Code",
    description: "Visual workflow builder for non-technical users, plus powerful APIs for developers.",
    benefits: ["Visual workflows", "REST APIs", "SDK libraries"],
    gradient: "from-secondary to-accent"
  }
];

const stats = [
  { icon: Clock, label: "Average Response Time", value: "1.2s" },
  { icon: Users, label: "Enterprise Customers", value: "500+" },
  { icon: Database, label: "Data Points Processed", value: "1B+" },
  { icon: CheckCircle2, label: "Success Rate", value: "99.9%" }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Built for{" "}
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Performance</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade features designed to scale with your business needs
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-card shadow-card mb-4">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-luxury transition-all duration-500 border-border/50 hover:border-accent/50 overflow-hidden"
              >
                <CardContent className="p-6">
                  <div className="relative mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-accent flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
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

export default FeaturesSection;