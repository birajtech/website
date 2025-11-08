import React from "react";
import { CheckCircle2, Target, Users, Award, Heart, Zap, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We stay ahead of technology trends to deliver tomorrow's solutions today. Our team constantly explores cutting-edge tools and methodologies."
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    description: "Your success drives everything we do. We listen, understand, and deliver solutions that align perfectly with your business objectives."
  },
  {
    icon: Award,
    title: "Excellence in Delivery",
    description: "We maintain the highest standards in code quality, project management, and customer service. Quality is never compromised."
  },
  {
    icon: Heart,
    title: "Passionate Team",
    description: "Our team is passionate about technology and committed to making a difference. We love what we do and it shows in our work."
  },
  {
    icon: Zap,
    title: "Agile & Efficient",
    description: "We use agile methodologies to deliver projects faster without sacrificing quality. Transparency and communication at every step."
  },
  {
    icon: Shield,
    title: "Security & Reliability",
    description: "We build secure, reliable solutions you can trust. Data protection and system stability are at the core of everything we create."
  }
];

const stats = [
  { number: "100+", label: "Projects Completed" },
  { number: "50+", label: "Happy Clients" },
  { number: "5+", label: "Years Experience" },
  { number: "15+", label: "Team Members" }
];

const expertise = [
  "Artificial Intelligence & Machine Learning",
  "Full-Stack Web Development",
  "Mobile App Development (iOS & Android)",
  "Cloud Architecture & DevOps",
  "UI/UX Design & Prototyping",
  "Data Science & Analytics",
  "Cybersecurity Solutions",
  "IoT & Embedded Systems"
];

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 mb-6 shadow-sm">
            <Award className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">About BirajTech</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
              Building the Future with
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              AI & Innovation
            </span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
            At BirajTech, we're more than just a technology company. We're your partners in digital transformation, 
            combining technical expertise with creative thinking to deliver solutions that make a real impact.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center bg-white border-none shadow-lg">
                <CardContent className="p-8">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-slate-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
                  Our Story
                </span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Founded with a vision to democratize AI and advanced technology solutions, BirajTech has grown 
                  from a small startup to a trusted partner for businesses worldwide.
                </p>
                <p>
                  Our journey began with a simple belief: technology should empower businesses, not complicate them. 
                  Today, we work with startups, SMEs, and enterprises to turn complex challenges into elegant solutions.
                </p>
                <p>
                  What sets us apart is our commitment to understanding your business deeply. We don't just write code; 
                  we architect solutions that align with your goals, scale with your growth, and adapt to changing markets.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-slate-900">Our Expertise</h3>
              <div className="space-y-3">
                {expertise.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 md:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
                Our Core Values
              </span>
            </h2>
            <p className="text-lg text-slate-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <Card 
                key={index}
                className="bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
              Meet Our Team
            </span>
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Our diverse team of engineers, designers, and strategists brings together decades of combined experience 
            in AI, software development, and digital transformation. We're united by our passion for innovation and 
            commitment to client success.
          </p>
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
            <p className="text-xl font-medium mb-4">
              "We don't just build software, we build partnerships that last."
            </p>
            <p className="text-blue-100">- BirajTech Team</p>
          </div>
        </div>
      </section>
    </div>
  );
}