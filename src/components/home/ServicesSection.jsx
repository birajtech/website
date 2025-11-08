import React from "react";
import { Brain, Sparkles, BarChart3, Bot, Lightbulb, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Custom ML models tailored to your business needs, from predictive analytics to pattern recognition.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Bot,
    title: "AI Chatbots",
    description: "Intelligent conversational agents that enhance customer service and automate support workflows.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform raw data into actionable insights with advanced analytics and visualization tools.",
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: Sparkles,
    title: "Computer Vision",
    description: "Image recognition, object detection, and visual analysis powered by state-of-the-art AI.",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: Zap,
    title: "Process Automation",
    description: "Streamline operations and reduce costs with intelligent automation solutions.",
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    icon: Lightbulb,
    title: "AI Strategy Consulting",
    description: "Expert guidance on implementing AI initiatives that align with your business objectives.",
    gradient: "from-indigo-500 to-blue-500"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 px-4 md:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
              AI Solutions Built for
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Your Success
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive AI services designed to solve real-world challenges and drive measurable results
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group border-none bg-white/60 backdrop-blur-sm hover:bg-white hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}