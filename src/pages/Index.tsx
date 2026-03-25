import { useState } from "react";
import Hero from "@/components/Hero";
import ProductForm from "@/components/ProductForm";
import AnalysisResults from "@/components/AnalysisResults";

// Mock data generator for demonstration
const generateMockAnalysis = (productData: any) => {
  const basePrice = Math.floor(Math.random() * 100000) + 20000;
  const variance = Math.floor(Math.random() * 20000) + 5000;
  
  // Simulate anomaly detection (30% chance)
  const anomalyDetected = Math.random() < 0.3;
  
  const marketMin = basePrice - variance;
  const marketMax = basePrice + variance;
  const predictedPrice = anomalyDetected 
    ? basePrice + (Math.random() < 0.5 ? variance * 1.5 : -variance * 1.2)
    : basePrice + (Math.random() - 0.5) * variance * 0.5;

  return {
    productName: productData.name,
    predictedPrice: Math.round(predictedPrice),
    marketPriceRange: {
      min: Math.round(marketMin),
      max: Math.round(marketMax)
    },
    anomalyDetected,
    confidence: Math.floor(Math.random() * 20) + 80,
    summary: anomalyDetected 
      ? `The predicted price of ₹${Math.round(predictedPrice).toLocaleString()} ${predictedPrice > marketMax ? 'is significantly above' : 'falls below'} the typical market range of ₹${Math.round(marketMin).toLocaleString()}–₹${Math.round(marketMax).toLocaleString()} for similar ${productData.category || 'products'}.`
      : `The predicted price of ₹${Math.round(predictedPrice).toLocaleString()} aligns well with the market range of ₹${Math.round(marketMin).toLocaleString()}–₹${Math.round(marketMax).toLocaleString()}, indicating normal pricing behavior.`,
    
    detailedAnalysis: anomalyDetected 
      ? `**Market Comparison Analysis:**\n\nSimilar products from ${productData.brand || 'competing brands'} with equivalent specifications are typically priced between ₹${Math.round(marketMin).toLocaleString()}–₹${Math.round(marketMax).toLocaleString()}.\n\n**Anomaly Factors:**\n• ${predictedPrice > marketMax ? 'Premium positioning due to advanced features' : 'Competitive pricing strategy or market disruption'}\n• Brand reputation and market positioning effects\n• ${productData.specifications ? 'Unique specifications influencing value perception' : 'Feature set differentiation from competitors'}\n\n**Price Deviation Analysis:**\nThe ${Math.abs(((predictedPrice - ((marketMin + marketMax) / 2)) / ((marketMin + marketMax) / 2)) * 100).toFixed(1)}% deviation suggests ${predictedPrice > marketMax ? 'premium market positioning or overvaluation' : 'aggressive pricing or potential undervaluation'}.`
      : `**Market Comparison Analysis:**\n\nThe predicted price demonstrates strong alignment with current market trends for ${productData.category || 'this product category'}.\n\n**Competitive Positioning:**\n• Price falls within expected range for similar ${productData.brand || 'brand'} products\n• Specifications and features justify the pricing structure\n• Market positioning appears optimal for target demographics\n\n**Value Assessment:**\nThe pricing reflects fair market value considering the product's feature set, brand reputation, and competitive landscape.`,
    
    developerNotes: `Model Performance Metrics:\n• Confidence Score: ${Math.floor(Math.random() * 20) + 80}%\n• Feature Importance: Brand (${Math.floor(Math.random() * 20) + 25}%), Category (${Math.floor(Math.random() * 15) + 20}%), Specs (${Math.floor(Math.random() * 25) + 15}%)\n• Training Data: ${Math.floor(Math.random() * 50000) + 10000} similar products\n• Model Type: Gradient Boosting Regressor with feature engineering\n\nData Quality Notes:\n${productData.specifications ? '✓ Rich specification data available' : '⚠ Limited specification details'}\n${productData.brand ? '✓ Brand information provided' : '⚠ Brand inference required'}\n${productData.category ? '✓ Category classification successful' : '⚠ Category auto-detected'}`,
    
    recommendations: anomalyDetected ? [
      predictedPrice > marketMax 
        ? "Consider market positioning strategy - premium pricing may require enhanced marketing to justify value proposition"
        : "Investigate potential cost advantages or market disruption opportunities at this price point",
      "Conduct competitive analysis to understand pricing gap and market reception",
      "Monitor customer price sensitivity and willingness to pay through A/B testing",
      "Analyze feature-to-price ratio compared to direct competitors"
    ] : [
      "Current pricing strategy appears well-calibrated for market conditions",
      "Consider slight premium positioning if unique features warrant differentiation",
      "Monitor competitor pricing changes and adjust strategy accordingly",
      "Focus on value communication rather than price competition"
    ]
  };
};

const Index = () => {
  const [currentView, setCurrentView] = useState<'hero' | 'form' | 'results'>('hero');
  const [analysisData, setAnalysisData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStarted = () => {
    setCurrentView('form');
  };

  const handleAnalyze = async (productData: any) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockData = generateMockAnalysis(productData);
    setAnalysisData(mockData);
    setIsLoading(false);
    setCurrentView('results');
  };

  const handleBack = () => {
    setCurrentView('form');
    setAnalysisData(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {currentView === 'hero' && (
        <Hero onGetStarted={handleGetStarted} />
      )}
      
      {currentView === 'form' && (
        <ProductForm 
          onAnalyze={handleAnalyze} 
          isLoading={isLoading}
        />
      )}
      
      {currentView === 'results' && analysisData && (
        <AnalysisResults 
          data={analysisData} 
          onBack={handleBack}
        />
      )}
    </div>
  );
};

export default Index;
