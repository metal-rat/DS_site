import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Languages } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

const Tutors = () => {
  const tutors = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "London, UK",
      languages: ["English", "Spanish"],
      specialization: "Business English",
      rating: 4.9,
      reviews: 127,
      experience: "8 years",
      rate: "€20/hour",
      bio: "Certified CELTA teacher specializing in business communication and exam preparation."
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "New York, USA",
      languages: ["English", "Mandarin"],
      specialization: "Conversational English",
      rating: 4.8,
      reviews: 98,
      experience: "6 years",
      rate: "€18/hour",
      bio: "Patient and encouraging tutor focused on building confidence through conversation."
    },
    {
      id: 3,
      name: "Emma Thompson",
      location: "Dublin, Ireland",
      languages: ["English", "French"],
      specialization: "Academic English",
      rating: 5.0,
      reviews: 145,
      experience: "10 years",
      rate: "€22/hour",
      bio: "University lecturer with expertise in academic writing and IELTS preparation."
    },
    {
      id: 4,
      name: "David Martinez",
      location: "Barcelona, Spain",
      languages: ["English", "Spanish", "Catalan"],
      specialization: "General English",
      rating: 4.7,
      reviews: 83,
      experience: "5 years",
      rate: "€16/hour",
      bio: "Dynamic teacher who makes learning fun through interactive activities and games."
    },
    {
      id: 5,
      name: "Laura Anderson",
      location: "Sydney, Australia",
      languages: ["English"],
      specialization: "Pronunciation & Accent",
      rating: 4.9,
      reviews: 112,
      experience: "7 years",
      rate: "€19/hour",
      bio: "Specialist in accent reduction and clear pronunciation for professional settings."
    },
    {
      id: 6,
      name: "James Wilson",
      location: "Toronto, Canada",
      languages: ["English", "French"],
      specialization: "Exam Preparation",
      rating: 4.8,
      reviews: 156,
      experience: "9 years",
      rate: "€21/hour",
      bio: "Expert in Cambridge, TOEFL, and IELTS exam preparation with proven results."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">Meet Our Tutors</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn from certified native speakers passionate about teaching
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutors.map((tutor) => (
              <Card key={tutor.id} className="hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-xl mb-1">{tutor.name}</CardTitle>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{tutor.location}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-sm font-bold">
                      {tutor.rate}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="font-semibold">{tutor.rating}</span>
                    <span className="text-sm text-muted-foreground">({tutor.reviews} reviews)</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-sm font-semibold mb-1">Specialization</p>
                      <Badge>{tutor.specialization}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Languages className="h-4 w-4 text-muted-foreground" />
                      <p className="text-sm">{tutor.languages.join(", ")}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {tutor.experience} of experience
                      </p>
                    </div>
                  </div>
                  <CardDescription className="mb-4">
                    {tutor.bio}
                  </CardDescription>
                  <Link to="/register">
                    <Button className="w-full">Book a Lesson</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto bg-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl">Want to Become a Tutor?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Join our team of professional language educators and start teaching students worldwide.
                </p>
                <Link to="/register">
                  <Button size="lg" variant="outline">Apply Now</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tutors;
