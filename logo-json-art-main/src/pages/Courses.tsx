import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "English A1 - Beginner",
      level: "A1",
      description: "Perfect for absolute beginners. Learn basic grammar, vocabulary, and everyday phrases.",
      duration: "8-12 weeks",
      students: "1,200+",
      price: "From €15/session"
    },
    {
      id: 2,
      title: "English A2 - Elementary",
      level: "A2",
      description: "Build on your foundation with more complex sentences and practical conversation skills.",
      duration: "10-14 weeks",
      students: "950+",
      price: "From €15/session"
    },
    {
      id: 3,
      title: "English B1 - Intermediate",
      level: "B1",
      description: "Develop fluency in everyday situations and expand your vocabulary significantly.",
      duration: "12-16 weeks",
      students: "820+",
      price: "From €18/session"
    },
    {
      id: 4,
      title: "English B2 - Upper Intermediate",
      level: "B2",
      description: "Master complex texts and discussions. Prepare for professional environments.",
      duration: "14-18 weeks",
      students: "640+",
      price: "From €18/session"
    },
    {
      id: 5,
      title: "English C1 - Advanced",
      level: "C1",
      description: "Achieve near-native fluency with sophisticated language use and nuanced expression.",
      duration: "16-20 weeks",
      students: "420+",
      price: "From €20/session"
    },
    {
      id: 6,
      title: "English C2 - Proficiency",
      level: "C2",
      description: "Master English at the highest level with precision, fluency, and cultural depth.",
      duration: "18-24 weeks",
      students: "280+",
      price: "From €20/session"
    },
    {
      id: 7,
      title: "Business English",
      level: "B2+",
      description: "Specialized course for professional communication, presentations, and negotiations.",
      duration: "12-16 weeks",
      students: "530+",
      price: "From €22/session"
    },
    {
      id: 8,
      title: "Conversational English",
      level: "B1+",
      description: "Focus on speaking and listening skills for real-world communication.",
      duration: "8-12 weeks",
      students: "890+",
      price: "From €16/session"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">Our Courses</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Structured learning paths from beginner to advanced, tailored to your goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-sm">
                      {course.level}
                    </Badge>
                    <span className="text-lg font-bold text-primary">{course.price}</span>
                  </div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-base">
                    {course.description}
                  </CardDescription>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{course.students} students</span>
                    </div>
                  </div>
                  <Link to="/register">
                    <Button className="w-full">Enroll Now</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto bg-primary/5">
              <CardHeader>
                <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-2xl">Not Sure Which Level?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Take our free placement test or book a consultation with one of our tutors to find the perfect starting point.
                </p>
                <Link to="/register">
                  <Button size="lg">Get Started</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
