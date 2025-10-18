import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, Calendar, Award, Globe, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";

const Home = () => {
  const features = [
    {
      icon: Users,
      title: "Expert Tutors",
      description: "Learn from certified native speakers with years of teaching experience"
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description: "Book sessions at times that work for you with our easy calendar system"
    },
    {
      icon: Globe,
      title: "Multilingual Platform",
      description: "Interface available in English, Romanian, and Spanish"
    },
    {
      icon: Award,
      title: "Certified Courses",
      description: "Structured curriculum from A1 to C2 levels following CEFR standards"
    },
    {
      icon: MessageSquare,
      title: "Interactive Learning",
      description: "Engaging one-on-one sessions tailored to your learning goals"
    },
    {
      icon: BookOpen,
      title: "Comprehensive Materials",
      description: "Access to quality learning resources and progress tracking"
    }
  ];

  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4" style={{ background: "var(--gradient-hero)" }}>
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Master Languages Online
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with certified tutors for personalized language learning. From A1 to C2, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="text-lg px-8">
                Start Learning Today
              </Button>
            </Link>
            <Link to="/tutors">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Meet Our Tutors
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Language Levels */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">All CEFR Levels Available</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {levels.map((level) => (
              <Card key={level} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">{level}</div>
                  <p className="text-sm text-muted-foreground">
                    {level.startsWith('A') ? 'Beginner' : level.startsWith('B') ? 'Intermediate' : 'Advanced'}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Why Choose DoloreSpeak?</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            We provide everything you need for successful language learning
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all">
                <CardHeader>
                  <feature.icon className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students already learning with DoloreSpeak
          </p>
          <Link to="/register">
            <Button size="lg" className="text-lg px-12">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 DoloreSpeak. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
