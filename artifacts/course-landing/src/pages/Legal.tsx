import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export function Terms() {
  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
        <Link href="/" className="inline-flex items-center text-primary hover:text-accent font-medium mb-8 no-underline">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        <h1>Terms of Service</h1>
        <p>Last updated: October 2025</p>
        <p>By accessing or using the DevMastery course platform, you agree to be bound by these terms...</p>
        <h2>1. Access License</h2>
        <p>Purchasing the course grants you a non-exclusive, non-transferable, revocable license to access and view the course content for personal, non-commercial educational purposes.</p>
        {/* Placeholder for legal text */}
      </div>
    </div>
  );
}

export function Privacy() {
  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
        <Link href="/" className="inline-flex items-center text-primary hover:text-accent font-medium mb-8 no-underline">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        <h1>Privacy Policy</h1>
        <p>Your privacy is important to us. This policy outlines how we collect, use, and protect your data...</p>
      </div>
    </div>
  );
}
