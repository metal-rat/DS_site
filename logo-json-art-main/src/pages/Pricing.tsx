import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

const Pricing = () => {
  const packages = [
    {
      name: "Starter",
      sessions: 4,
      price: 80,
      pricePerSession: 20,
      discount: null,
      popular: false,
      features: [
        "4 one-on-one sessions",
        "Flexible scheduling",
        "Learning materials included",
        "Progress tracking",
        "Email support"
      ]
    },
    {
      name: "Essential",
      sessions: 10,
      price: 180,
      pricePerSession: 18,
      discount: "Save 10%",
      popular: true,
      features: [
        "10 one-on-one sessions",
        "Priority scheduling",
        "All learning materials",
        "Detailed progress reports",
        "Email & chat support",
        "Homework review"
      ]
    },
    {
      name: "Professional",
      sessions: 20,
      price: 340,
      pricePerSession: 17,
      discount: "Save 15%",
      popular: false,
      features: [
        "20 one-on-one sessions",
        "Premium tutor selection",
        "All learning materials",
        "Comprehensive progress tracking",
        "Priority support",
        "Homework & assignment review",
        "Monthly progress calls"
      ]
    },
    {
      name: "Intensive",
      sessions: 30,
      price: 480,
      pricePerSession: 16,
      discount: "Save 20%",
      popular: false,
      features: [
        "30 one-on-one sessions",
        "Premium tutor selection",
        "All learning materials",
        "Advanced progress analytics",
        "24/7 priority support",
        "Unlimited homework review",
        "Weekly progress calls",
        "Certification upon completion"
      ]
    },
    {
      name: "Master",
      sessions: 50,
      price: 750,
      pricePerSession: 15,
      discount: "Save 25%",
      popular: false,
      features: [
        "50 one-on-one sessions",
        "Elite tutor selection",
        "Premium learning materials",
        "Advanced progress analytics",
        "24/7 VIP support",
        "Unlimited homework review",
        "Bi-weekly progress calls",
        "Official certification",
        "Exam preparation support"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the package that fits your learning goals. All packages include quality materials and expert instruction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`relative hover:shadow-lg transition-all ${
                  pkg.popular ? 'border-primary border-2 shadow-lg' : ''
                }`}
              >
                {pkg.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}
                {pkg.discount && (
                  <Badge variant="secondary" className="absolute -top-3 right-4">
                    {pkg.discount}
                  </Badge>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                  <CardDescription className="text-lg">
                    {pkg.sessions} Sessions
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-5xl font-bold">€{pkg.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    €{pkg.pricePerSession} per session
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/register">
                    <Button 
                      className="w-full" 
                      variant={pkg.popular ? "default" : "outline"}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="bg-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Flexible Payment Options</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  All packages are valid for 6 months from purchase date. Sessions can be scheduled at your convenience. We accept all major credit cards and secure online payments through Stripe.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                  <span>✓ Secure Payment</span>
                  <span>✓ Money-back Guarantee</span>
                  <span>✓ Flexible Scheduling</span>
                  <span>✓ No Hidden Fees</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
