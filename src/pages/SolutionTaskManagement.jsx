import React from "react";
import { CheckSquare, Mic, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const features = [
  { icon: Mic, title: "Voice Assistant", description: "Create and manage tasks hands-free with natural voice commands" },
  { icon: TrendingUp, title: "Career Growth AI", description: "Get personalized recommendations to advance your career based on your task patterns" },
  { icon: Users, title: "Team Collaboration", description: "Work seamlessly with your team and track collective progress" },
  { icon: CheckSquare, title: "Smart Prioritization", description: "AI automatically prioritizes tasks based on deadlines and importance" }
];

export default function SolutionTaskManagement() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
      <section className="relative py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Smart Task Management
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              AI-powered task management with career growth recommendations and voice assistant integration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to={createPageUrl("Contact")}>
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 px-8 py-6 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}