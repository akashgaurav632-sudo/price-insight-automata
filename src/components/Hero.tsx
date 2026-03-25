import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, TrendingUp, Shield } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero opacity-75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            AI-Powered Price
            <span className="block bg-gradient-to-r from-primary-glow to-white bg-clip-text text-transparent">
              Prediction Engine
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
            Advanced machine learning algorithms analyze market trends to predict accurate product prices
            and detect pricing anomalies in real-time.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="hero" 
              size="lg"
              onClick={onGetStarted}
              className="gap-2"
            >
              Start Analysis <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="ghost-light" size="lg" className="gap-2">
              View Demo <BarChart3 className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 shadow-glow">
                <TrendingUp className="w-8 h-8 text-primary-glow" />
              </div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">Market Analysis</h3>
              <p className="text-primary-foreground/80 text-sm">Real-time market data comparison and trend analysis</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 shadow-glow">
                <BarChart3 className="w-8 h-8 text-primary-glow" />
              </div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">ML Predictions</h3>
              <p className="text-primary-foreground/80 text-sm">Advanced regression models for accurate price forecasting</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 shadow-glow">
                <Shield className="w-8 h-8 text-primary-glow" />
              </div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">Anomaly Detection</h3>
              <p className="text-primary-foreground/80 text-sm">Intelligent identification and explanation of price outliers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;