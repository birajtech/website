import React from "react";
import { Briefcase, CheckSquare, ArrowRight, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const products = [
  {
    icon: Briefcase,
    title: "AI Job Search Assistant",
    description: "Your personal AI-powered job hunting companion that automatically searches, matches, and applies to relevant positions while you focus on preparing for interviews.",
    gradient: "from-blue-500 to-cyan-500",
    features: [
      "Automated job searching across multiple platforms",
      "AI-powered resume optimization for each application",
      "Smart job matching based on your skills and preferences",
      "Application tracking and follow-up reminders",
      "Interview preparation with AI coaching",
      "Salary negotiation insights"
    ],
    comingSoon: false,
    path: "ProductJobSearch"
  },
  {
    icon: CheckSquare,
    title: "SmartTask Pro",
    description: "Next-generation task management powered by AI. Get personalized productivity insights, voice-controlled task management, and career growth recommendations.",
    gradient: "from-purple-500 to-pink-500",
    features: [
      "Voice-controlled task creation and management",
      "AI-powered career growth recommendations",
      "Smart priority detection and scheduling",
      "Team collaboration with AI insights",
      "Progress analytics and productivity reports",
      "Integration with popular tools"
    ],
    comingSoon: false,
    path: "ProductSmartTask"
  }
];

export default function Products() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
          <div className="absolute top-40 -right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Our Products</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
                AI Products Built to
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Empower Your Success
              </span>
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Ready-to-use AI products designed to solve real-world challenges and boost productivity. 
              Start using them today and experience the power of intelligent automation.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {products.map((product, index) => (
              <Card 
                key={index}
                className="group border-none bg-white hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <CardContent className="p-8">
                  {product.comingSoon && (
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold rounded-full">
                        Coming Soon
                      </span>
                    </div>
                  )}
                  
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <product.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors">
                    {product.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                    {product.description}
                  </p>
                  
                  {/* Features List */}
                  <div className="space-y-3 pt-6 border-t border-slate-100 mb-8">
                    <h4 className="font-semibold text-slate-900 mb-3">Key Features:</h4>
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${product.gradient} mt-1.5 flex-shrink-0`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link to={createPageUrl(product.path)}>
                    <Button 
                      className={`w-full bg-gradient-to-r ${product.gradient} text-white hover:opacity-90 py-6 text-lg group/btn`}
                      disabled={product.comingSoon}
                    >
                      {product.comingSoon ? "Notify Me" : "Learn More"}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Can't find what you're looking for? We can build custom AI products tailored specifically to your needs.
            </p>
            <Link to={createPageUrl("Contact")}>
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-slate-50 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Discuss Your Project
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}