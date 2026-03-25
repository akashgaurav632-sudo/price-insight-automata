import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Loader2, Search, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import ProgressSteps from "@/components/ui/progress-steps";

interface ProductData {
  name: string;
  brand: string;
  category: string;
  specifications: string;
  features: string;
}

interface ProductFormProps {
  onAnalyze: (data: ProductData) => void;
  isLoading?: boolean;
}

const ProductForm = ({ onAnalyze, isLoading }: ProductFormProps) => {
  const [formData, setFormData] = useState<ProductData>({
    name: "",
    brand: "",
    category: "",
    specifications: "",
    features: ""
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [completionPercentage, setCompletionPercentage] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const analysisSteps = [
    { id: 1, title: "Data Processing", description: "Analyzing input" },
    { id: 2, title: "Market Research", description: "Fetching prices" },
    { id: 3, title: "AI Prediction", description: "Running ML model" },
    { id: 4, title: "Report Generation", description: "Creating insights" }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setCurrentStep(0);
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < analysisSteps.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    const filledFields = Object.values(formData).filter(value => value.trim()).length;
    const totalFields = Object.keys(formData).length;
    setCompletionPercentage((filledFields / totalFields) * 100);
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      errors.name = "Product name is required";
    }
    
    setFieldErrors(errors);
    
    if (Object.keys(errors).length === 0) {
      onAnalyze(formData);
    }
  };

  const handleInputChange = (field: keyof ProductData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const getFieldStatus = (field: keyof ProductData) => {
    if (fieldErrors[field]) return "error";
    if (formData[field].trim()) return "success";
    return "default";
  };

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background animation */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, hsl(var(--primary)) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, hsl(var(--primary)) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 20%, hsl(var(--primary)) 0%, transparent 50%)"
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
      />
      
      <div className="container mx-auto max-w-2xl relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <Sparkles className="inline w-8 h-8 mr-2 text-primary" />
            Product Analysis
          </h2>
          <p className="text-muted-foreground text-lg">
            Enter product details to get AI-powered price predictions and market insights
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-8"
            >
              <Card className="shadow-card border-primary/20">
                <CardHeader>
                  <CardTitle className="text-center text-xl">
                    <Loader2 className="w-6 h-6 mr-2 animate-spin inline" />
                    Analyzing Your Product...
                  </CardTitle>
                  <CardDescription className="text-center">
                    Our AI is processing your product data and market information
                  </CardDescription>
                </CardHeader>
                <CardContent className="py-8">
                  <ProgressSteps steps={analysisSteps} currentStep={currentStep} />
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="shadow-card hover:shadow-lg transition-all duration-300 border-primary/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Search className="w-5 h-5 text-primary" />
                        Product Information
                      </CardTitle>
                      <CardDescription>
                        Provide as much detail as possible for more accurate predictions
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Completion</p>
                      <p className="text-sm font-medium text-primary">{Math.round(completionPercentage)}%</p>
                      <Progress value={completionPercentage} className="w-20 h-2 mt-1" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <Label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                          Product Name *
                          {getFieldStatus("name") === "success" && (
                            <CheckCircle className="w-3 h-3 text-success" />
                          )}
                          {getFieldStatus("name") === "error" && (
                            <AlertCircle className="w-3 h-3 text-destructive" />
                          )}
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="e.g., iPhone 15 Pro Max"
                          required
                          className={cn(
                            "mt-2 transition-all duration-200",
                            getFieldStatus("name") === "error" && "border-destructive focus:border-destructive",
                            getFieldStatus("name") === "success" && "border-success focus:border-success"
                          )}
                        />
                        {fieldErrors.name && (
                          <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-destructive mt-1"
                          >
                            {fieldErrors.name}
                          </motion.p>
                        )}
                      </motion.div>
                      
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <Label htmlFor="brand" className="text-sm font-medium flex items-center gap-2">
                          Brand
                          {getFieldStatus("brand") === "success" && (
                            <CheckCircle className="w-3 h-3 text-success" />
                          )}
                        </Label>
                        <Input
                          id="brand"
                          value={formData.brand}
                          onChange={(e) => handleInputChange("brand", e.target.value)}
                          placeholder="e.g., Apple"
                          className={cn(
                            "mt-2 transition-all duration-200",
                            getFieldStatus("brand") === "success" && "border-success focus:border-success"
                          )}
                        />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Label htmlFor="category" className="text-sm font-medium flex items-center gap-2">
                        Category
                        {getFieldStatus("category") === "success" && (
                          <CheckCircle className="w-3 h-3 text-success" />
                        )}
                      </Label>
                      <Input
                        id="category"
                        value={formData.category}
                        onChange={(e) => handleInputChange("category", e.target.value)}
                        placeholder="e.g., Smartphones, Laptops, Gaming"
                        className={cn(
                          "mt-2 transition-all duration-200",
                          getFieldStatus("category") === "success" && "border-success focus:border-success"
                        )}
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Label htmlFor="specifications" className="text-sm font-medium flex items-center gap-2">
                        Key Specifications
                        {getFieldStatus("specifications") === "success" && (
                          <CheckCircle className="w-3 h-3 text-success" />
                        )}
                      </Label>
                      <Textarea
                        id="specifications"
                        value={formData.specifications}
                        onChange={(e) => handleInputChange("specifications", e.target.value)}
                        placeholder="e.g., 256GB Storage, A17 Pro Chip, 6.7-inch Display"
                        rows={3}
                        className={cn(
                          "mt-2 transition-all duration-200",
                          getFieldStatus("specifications") === "success" && "border-success focus:border-success"
                        )}
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Label htmlFor="features" className="text-sm font-medium flex items-center gap-2">
                        Additional Features
                        {getFieldStatus("features") === "success" && (
                          <CheckCircle className="w-3 h-3 text-success" />
                        )}
                      </Label>
                      <Textarea
                        id="features"
                        value={formData.features}
                        onChange={(e) => handleInputChange("features", e.target.value)}
                        placeholder="e.g., ProRAW Camera, 5G Support, MagSafe Compatible"
                        rows={2}
                        className={cn(
                          "mt-2 transition-all duration-200",
                          getFieldStatus("features") === "success" && "border-success focus:border-success"
                        )}
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <Button 
                        type="submit" 
                        className="w-full group relative overflow-hidden" 
                        size="lg"
                        disabled={isLoading || !formData.name.trim()}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="relative z-10 flex items-center justify-center">
                          <Search className="w-4 h-4 mr-2" />
                          Analyze Product Price
                        </span>
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductForm;