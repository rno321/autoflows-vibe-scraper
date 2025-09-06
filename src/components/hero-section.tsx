import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ChevronRight, Sparkles, Database, Target } from "lucide-react";

const HeroSection = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-glow backdrop-blur-sm rounded-full px-6 py-2 mb-8 border border-warning/20">
            <Sparkles className="h-4 w-4 text-warning" />
            <span className="text-sm font-medium">Launching Soon - Join the Waitlist</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-ocean bg-clip-text text-transparent">
              Scrape the Web's
            </span>
            <br />
            <span className="text-foreground">Hidden Vibes</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            AI-powered web scraping for go-to-market specialists. 
            Extract insights, analyze sentiment, and discover opportunities 
            that your competitors miss.
          </p>

          {/* Waitlist Form */}
          <div className="max-w-md mx-auto mb-12">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 bg-card/50 backdrop-blur-sm border-accent/30 focus:border-accent"
              />
              <Button 
                className="h-12 px-8 bg-gradient-fire hover:shadow-fire transition-all duration-300"
                disabled={!email}
              >
                Join Waitlist
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              No spam. Unsubscribe at any time.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 mb-4">
                <Database className="h-6 w-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-foreground">1M+</div>
              <div className="text-muted-foreground">Data Points</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground">99.9%</div>
              <div className="text-muted-foreground">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/10 mb-4">
                <Sparkles className="h-6 w-6 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-foreground">10x</div>
              <div className="text-muted-foreground">Faster</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;