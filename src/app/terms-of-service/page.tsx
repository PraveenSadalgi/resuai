import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service - ResuAI",
  description: "Terms and conditions for using ResuAI's services.",
};

export default function TermsOfServicePage() {
  return (
    <main className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight mb-6">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="prose prose-slate max-w-none dark:prose-invert">
            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="mb-4">
                By accessing or using the ResuAI service, you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">2. Description of Service</h2>
              <p className="mb-4">
                ResuAI provides an online platform that allows users to create, edit, and manage resumes 
                using AI-powered tools and templates. The service may be modified or discontinued at any time.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">3. User Accounts</h2>
              <p className="mb-2">
                To access certain features, you may need to create an account. You are responsible for:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Ensuring your information is accurate and up-to-date</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">4. User Content</h2>
              <p className="mb-2">
                You retain ownership of any content you submit to our service. By using our service, you grant us a 
                worldwide, non-exclusive, royalty-free license to use, reproduce, and process your content 
                to provide and improve our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">5. Limitation of Liability</h2>
              <p className="mb-4">
                ResuAI is provided "as is" without any warranties. We do not guarantee that:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>The service will be uninterrupted or error-free</li>
                <li>The results of using the service will be accurate or reliable</li>
                <li>The quality of any products, services, or information obtained through the service will meet your expectations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">6. Changes to Terms</h2>
              <p className="mb-4">
                We reserve the right to modify these terms at any time. We will provide notice of 
                significant changes through our website or by email. Your continued use of the service 
                constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">7. Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <p className="mt-2">
                <a href="mailto:legal@resuai.app" className="text-primary hover:underline">
                  legal@resuai.app
                </a>
              </p>
            </section>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
