import React from "react";
import { Shield, Eye, AlertTriangle, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function SolutionCybersecurity() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-red-50">
      <section className="relative py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              Automated Cybersecurity Monitoring
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-12">
            AI-powered threat detection and response that protects your infrastructure 24/7
          </p>
          <Link to={createPageUrl("Contact")}>
            <Button size="lg" className="bg-gradient-to-r from-red-600 to-pink-600 hover:opacity-90 px-8 py-6 text-lg">
              Secure Your Business
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}