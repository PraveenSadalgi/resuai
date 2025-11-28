import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us - ResuAI",
  description: "Learn about ResuAI and our mission to help job seekers create professional resumes with AI assistance.",
};

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">About ResuAI</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Empowering job seekers with AI-powered tools to create professional resumes that stand out.
        </p>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle>Our Mission</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p>
              At ResuAI, we believe that everyone deserves to present their best professional self. 
              Our mission is to simplify the resume creation process using AI technology, making it 
              easier for job seekers to create ATS-friendly resumes that get noticed.
            </p>
            <p>
              Founded in 2023, our team of developers and career experts have built a platform that 
              combines the latest AI technology with proven resume writing strategies to help you land 
              your dream job.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-6">Ready to create your resume?</h2>
        <Button asChild size="lg">
          <Link href="/editor">
            Get Started <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </main>
  );
}
