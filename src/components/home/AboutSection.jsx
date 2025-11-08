import React from "react";
import { CheckCircle2, Target, Users, Award } from "lucide-react";

const benefits = [
  "Cutting-edge AI technology and frameworks",
  "Experienced team of AI engineers and data scientists",
  "Custom solutions tailored to your industry",
  "End-to-end support from ideation to deployment",
  "Scalable architecture built for growth",
  "Proven track record of successful implementations"
];

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We stay ahead of AI trends to deliver tomorrow's solutions today"
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Your success drives everything we do, from strategy to execution"
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in code quality and project delivery"
  }
];

export default function AboutSection() {
  return (
    <section className="py-24 px-4 md:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 mb-6 shadow-sm">
              <Award className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">About BirajTech</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
                Leading the Future of
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                AI Innovation
              </span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              At BirajTech, we're passionate about harnessing the power of artificial intelligence 
              to solve complex business challenges. Our team combines deep technical expertise 
              with industry knowledge to deliver solutions that create lasting impact.
            </p>

            {/* Benefits List */}
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-slate-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Values */}
          <div className="space-y-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}