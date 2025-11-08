import React from "react";
import { MessageSquare, CheckSquare, Star, Package, Bot, BarChart3, Shield, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const solutions = [
  {
    icon: MessageSquare,
    title: "AI Chatbot Building",
    description: "Intelligent conversational AI that understands context, learns from interactions, and provides 24/7 customer support with human-like responses.",
    gradient: "from-blue-500 to-cyan-500",
    features: ["Natural Language Processing", "Multi-language Support", "Context Awareness", "Easy Integration"],
    path: "SolutionChatbot"
  },
  {
    icon: CheckSquare,
    title: "Smart Task Management",
    description: "AI-powered task management with career growth recommendations and voice assistant. Stay organized and advance your career with intelligent insights.",
    gradient: "from-purple-500 to-pink-500",
    features: ["AI Career Recommendations", "Voice Assistant", "Smart Prioritization", "Progress Tracking"],
    path: "SolutionTaskManagement"
  },
  {
    icon: Star,
    title: "Recommendation Systems",
    description: "Personalized recommendation engines that understand user preferences and behavior to deliver relevant suggestions that drive engagement and sales.",
    gradient: "from-orange-500 to-red-500",
    features: ["Collaborative Filtering", "Content-Based Filtering", "Real-time Personalization", "A/B Testing"],
    path: "SolutionRecommendation"
  },
  {
    icon: Package,
    title: "AI Inventory Management",
    description: "Smart inventory optimization with predictive analytics. Reduce costs, prevent stockouts, and automate reordering with AI-driven insights.",
    gradient: "from-green-500 to-emerald-500",
    features: ["Demand Forecasting", "Auto-reordering", "Real-time Tracking", "Cost Optimization"],
    path: "SolutionInventory"
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    description: "Tailored AI agents for any business process. From customer service to data analysis, we build intelligent agents that work for you 24/7.",
    gradient: "from-indigo-500 to-purple-500",
    features: ["Custom Training", "Multi-task Capability", "API Integration", "Scalable Architecture"],
    path: "SolutionAIAgents"
  },
  {
    icon: BarChart3,
    title: "AI Analytics & Strategies",
    description: "Transform raw data into actionable insights with advanced AI analytics. Make data-driven decisions with predictive modeling and strategic recommendations.",
    gradient: "from-cyan-500 to-blue-500",
    features: ["Predictive Analytics", "Business Intelligence", "Custom Dashboards", "Strategic Planning"],
    path: "SolutionAnalytics"
  },
  {
    icon: Shield,
    title: "Automated Cybersecurity Monitoring",
    description: "AI-powered threat detection and response system that continuously monitors your infrastructure and neutralizes threats before they cause damage.",
    gradient: "from-red-500 to-pink-500",
    features: ["Real-time Threat Detection", "Automated Response", "Compliance Monitoring", "Incident Reports"],
    path: "SolutionCybersecurity"
  }
];

export default function Solutions() {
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
                AI-Powered Solutions
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                for Modern Business
              </span>
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Discover our comprehensive suite of AI solutions designed to transform your business operations, 
              enhance customer experience, and drive growth through intelligent automation.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <Card 
                key={index}
                className="group border-none bg-white hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <solution.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {solution.description}
                  </p>
                  
                  {/* Features List */}
                  <div className="space-y-2 pt-4 border-t border-slate-100 mb-6">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${solution.gradient}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link to={createPageUrl(solution.path)}>
                    <Button 
                      variant="outline" 
                      className="w-full group/btn hover:bg-blue-50 hover:border-blue-600"
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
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
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-blue-50 text-lg mb-8">
              Let's discuss how our AI solutions can help you achieve your goals and stay ahead of the competition.
            </p>
            <Link to={createPageUrl("Contact")}>
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-slate-50 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start Your Project Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}