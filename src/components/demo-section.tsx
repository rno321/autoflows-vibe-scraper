import { Play, Eye, TrendingUp, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const DemoSection = () => {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            See VibeScraper in{" "}
            <span className="bg-gradient-ocean bg-clip-text text-transparent">Action</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Watch how our AI-powered scraping transforms raw web data into actionable go-to-market insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Demo Video */}
          <div className="relative">
            <Card className="overflow-hidden shadow-luxury border-accent/20">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-gradient-ocean rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button 
                      size="lg"
                      className="h-16 w-16 rounded-full bg-card/90 hover:bg-card shadow-glow backdrop-blur-sm group"
                    >
                      <Play className="h-8 w-8 text-primary ml-1 group-hover:scale-110 transition-transform" />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-card/80 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-sm text-card-foreground">
                        Demo: Scraping competitor pricing in real-time
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-card shadow-card rounded-xl p-4 border border-accent/20">
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">2.5k views</span>
              </div>
            </div>
          </div>

          {/* Demo Features */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Real-time Market Analysis</h3>
                <p className="text-muted-foreground">
                  Monitor competitor pricing, product launches, and market sentiment as they happen.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Sentiment Scoring</h3>
                <p className="text-muted-foreground">
                  AI-powered analysis of customer reviews, social media, and forum discussions.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                <Eye className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Visual Data Extraction</h3>
                <p className="text-muted-foreground">
                  Extract data from images, charts, and complex layouts with computer vision.
                </p>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full bg-gradient-ocean hover:shadow-glow transition-all duration-300"
            >
              Request a Personal Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;