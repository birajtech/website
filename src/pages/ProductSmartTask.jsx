import React from "react";
import { CheckSquare, Mic, TrendingUp, Users, Bell, BarChart3, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const features = [
  { icon: Mic, title: "Voice Control", description: "Manage tasks hands-free with voice commands" },
  { icon: TrendingUp, title: "Career Growth AI", description: "Get personalized career advancement recommendations" },
  { icon: Users, title: "Team Collaboration", description: "Work seamlessly with your team" },
  { icon: Bell, title: "Smart Reminders", description: "AI-powered notifications at the right time" },
  { icon: BarChart3, title: "Productivity Analytics", description: "Track your progress and optimize your workflow" },
  { icon: CheckSquare, title: "Auto-Prioritization", description: "AI automatically organizes your tasks by importance" }
];

export default function ProductSmartTask() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
      <section className="relative py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-purple-100 mb-6 shadow-sm">
              <CheckSquare className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-900">Product</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SmartTask Pro
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Next-generation task management with AI-powered productivity insights, voice control, and career growth recommendations
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to={createPageUrl("Contact")}>
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 px-8 py-6 text-lg">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                Watch Demo
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-all">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}