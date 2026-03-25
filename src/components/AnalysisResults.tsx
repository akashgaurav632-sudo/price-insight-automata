import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  BarChart3, 
  Settings,
  Lightbulb,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Share,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalysisData {
  productName: string;
  predictedPrice: number;
  marketPriceRange: {
    min: number;
    max: number;
  };
  anomalyDetected: boolean;
  confidence: number;
  summary: string;
  detailedAnalysis: string;
  developerNotes: string;
  recommendations: string[];
}

interface AnalysisResultsProps {
  data: AnalysisData;
  onBack: () => void;
}

const AnalysisResults = ({ data, onBack }: AnalysisResultsProps) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    detailed: true,
    developer: false,
    recommendations: true
  });
  const [copiedField, setCopiedField] = useState<string>("");

  const {
    productName,
    predictedPrice,
    marketPriceRange,
    anomalyDetected,
    confidence,
    summary,
    detailedAnalysis,
    developerNotes,
    recommendations
  } = data;

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const isAboveRange = predictedPrice > marketPriceRange.max;
  const isBelowRange = predictedPrice < marketPriceRange.min;
  const isInRange = !isAboveRange && !isBelowRange;

  return (
    <TooltipProvider>
      <section className="py-20 px-6 relative overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            background: [
              "radial-gradient(circle at 30% 30%, hsl(var(--primary)) 0%, transparent 70%)",
              "radial-gradient(circle at 70% 70%, hsl(var(--primary)) 0%, transparent 70%)",
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        />
        
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div 
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button 
              variant="ghost" 
              onClick={onBack} 
              className="gap-2 hover:bg-primary/10 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Form
            </Button>
            
            <div className="flex gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Share Report</TooltipContent>
              </Tooltip>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Download PDF</TooltipContent>
              </Tooltip>
            </div>
          </motion.div>

          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Price Analysis Report
            </h2>
            <p className="text-muted-foreground text-lg">
              AI-generated insights for <span className="font-semibold text-primary">{productName}</span>
            </p>
          </motion.div>

          <motion.div 
            className="grid gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="shadow-card hover:shadow-lg transition-all duration-300 border-primary/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      📌 User Summary
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6, type: "spring" }}
                      >
                        {anomalyDetected ? (
                          <Badge variant="destructive" className="gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            Anomaly Detected
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1 bg-success-light text-success border-success/20">
                            <CheckCircle className="w-3 h-3" />
                            Normal Range
                          </Badge>
                        )}
                      </motion.div>
                    </CardTitle>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(summary, "summary")}
                          className="opacity-60 hover:opacity-100"
                        >
                          {copiedField === "summary" ? (
                            <CheckCircle className="w-4 h-4 text-success" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Copy Summary</TooltipContent>
                    </Tooltip>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 }}
                      className="group"
                    >
                      <div className="text-center p-6 bg-gradient-primary rounded-lg text-primary-foreground shadow-primary hover:shadow-primary-glow transition-all duration-300 group-hover:scale-105">
                        <h3 className="text-lg font-medium mb-2">Predicted Price</h3>
                        <motion.p 
                          className="text-3xl font-bold"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1 }}
                        >
                          {formatPrice(predictedPrice)}
                        </motion.p>
                        <div className="flex items-center justify-center mt-2 gap-2">
                          <div className="w-2 h-2 bg-primary-foreground rounded-full animate-pulse" />
                          <p className="text-sm opacity-90">
                            Confidence: {confidence}%
                          </p>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 }}
                      className="group"
                    >
                      <div className="text-center p-6 bg-secondary rounded-lg hover:bg-secondary/80 transition-all duration-300 group-hover:scale-105">
                        <h3 className="text-lg font-medium mb-2 text-secondary-foreground">Market Range</h3>
                        <p className="text-xl font-semibold text-secondary-foreground">
                          {formatPrice(marketPriceRange.min)} - {formatPrice(marketPriceRange.max)}
                        </p>
                        <motion.div 
                          className="flex items-center justify-center mt-3 gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.2 }}
                        >
                          {isAboveRange && (
                            <>
                              <TrendingUp className="w-4 h-4 text-warning animate-bounce" />
                              <span className="text-sm text-warning font-medium">Above Range</span>
                            </>
                          )}
                          {isBelowRange && (
                            <>
                              <TrendingDown className="w-4 h-4 text-success animate-bounce" />
                              <span className="text-sm text-success font-medium">Below Range</span>
                            </>
                          )}
                          {isInRange && (
                            <>
                              <CheckCircle className="w-4 h-4 text-success animate-pulse" />
                              <span className="text-sm text-success font-medium">Within Range</span>
                            </>
                          )}
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                  
                  <motion.div 
                    className="mt-6 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    <p className="text-muted-foreground leading-relaxed">{summary}</p>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Detailed Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="shadow-card hover:shadow-lg transition-all duration-300 border-primary/20">
                <Collapsible 
                  open={expandedSections.detailed} 
                  onOpenChange={() => toggleSection("detailed")}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors rounded-t-lg">
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-5 h-5 text-primary" />
                          🔍 Detailed Analysis
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyToClipboard(detailedAnalysis, "analysis");
                                }}
                                className="opacity-60 hover:opacity-100"
                              >
                                {copiedField === "analysis" ? (
                                  <CheckCircle className="w-4 h-4 text-success" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Copy Analysis</TooltipContent>
                          </Tooltip>
                          <motion.div
                            animate={{ rotate: expandedSections.detailed ? 90 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronRight className="w-5 h-5" />
                          </motion.div>
                        </div>
                      </div>
                      <CardDescription>
                        In-depth breakdown of the price prediction and market comparison
                      </CardDescription>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <AnimatePresence>
                    {expandedSections.detailed && (
                      <CollapsibleContent asChild>
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <CardContent>
                            <div className="prose prose-gray dark:prose-invert max-w-none">
                              <p className="leading-relaxed whitespace-pre-line">{detailedAnalysis}</p>
                            </div>
                          </CardContent>
                        </motion.div>
                      </CollapsibleContent>
                    )}
                  </AnimatePresence>
                </Collapsible>
              </Card>
            </motion.div>

            {/* Developer Notes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="shadow-card hover:shadow-lg transition-all duration-300 border-primary/20">
                <Collapsible 
                  open={expandedSections.developer} 
                  onOpenChange={() => toggleSection("developer")}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors rounded-t-lg">
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Settings className="w-5 h-5 text-primary animate-spin-slow" />
                          ⚙️ Developer Notes
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyToClipboard(developerNotes, "developer");
                                }}
                                className="opacity-60 hover:opacity-100"
                              >
                                {copiedField === "developer" ? (
                                  <CheckCircle className="w-4 h-4 text-success" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Copy Notes</TooltipContent>
                          </Tooltip>
                          <motion.div
                            animate={{ rotate: expandedSections.developer ? 90 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronRight className="w-5 h-5" />
                          </motion.div>
                        </div>
                      </div>
                      <CardDescription>
                        Technical insights about model behavior and feature importance
                      </CardDescription>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <AnimatePresence>
                    {expandedSections.developer && (
                      <CollapsibleContent asChild>
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <CardContent>
                            <div className="bg-muted p-4 rounded-lg font-mono text-sm hover:bg-muted/80 transition-colors">
                              <p className="whitespace-pre-line">{developerNotes}</p>
                            </div>
                          </CardContent>
                        </motion.div>
                      </CollapsibleContent>
                    )}
                  </AnimatePresence>
                </Collapsible>
              </Card>
            </motion.div>

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Card className="shadow-card hover:shadow-lg transition-all duration-300 border-primary/20">
                  <Collapsible 
                    open={expandedSections.recommendations} 
                    onOpenChange={() => toggleSection("recommendations")}
                  >
                    <CollapsibleTrigger asChild>
                      <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors rounded-t-lg">
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-primary animate-pulse" />
                            💡 Recommendations
                          </CardTitle>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {recommendations.length} insights
                            </Badge>
                            <motion.div
                              animate={{ rotate: expandedSections.recommendations ? 90 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronRight className="w-5 h-5" />
                            </motion.div>
                          </div>
                        </div>
                        <CardDescription>
                          Actionable insights for pricing strategy and further analysis
                        </CardDescription>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <AnimatePresence>
                      {expandedSections.recommendations && (
                        <CollapsibleContent asChild>
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <CardContent>
                              <ul className="space-y-4">
                                {recommendations.map((rec, index) => (
                                  <motion.li 
                                    key={index} 
                                    className="flex items-start gap-3 group"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                  >
                                    <motion.div 
                                      className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 flex-shrink-0 group-hover:bg-primary/20 transition-colors"
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.95 }}
                                    >
                                      <span className="text-xs font-medium text-primary">{index + 1}</span>
                                    </motion.div>
                                    <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">{rec}</p>
                                  </motion.li>
                                ))}
                              </ul>
                            </CardContent>
                          </motion.div>
                        </CollapsibleContent>
                      )}
                    </AnimatePresence>
                  </Collapsible>
                </Card>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </TooltipProvider>
  );
};

export default AnalysisResults;