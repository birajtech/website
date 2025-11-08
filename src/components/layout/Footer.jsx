import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigationLinks = [
  { name: "Home", path: "Home" },
  { name: "About Us", path: "About" },
  { name: "Solutions", path: "Solutions" },
  { name: "Products", path: "Products" },
  { name: "Contact", path: "Contact" }
];

const solutionLinks = [
  { name: "AI Chatbot Building", path: "SolutionChatbot" },
  { name: "Smart Task Management", path: "SolutionTaskManagement" },
  { name: "Recommendation Systems", path: "SolutionRecommendation" },
  { name: "AI Inventory Management", path: "SolutionInventory" },
  { name: "Custom AI Agents", path: "SolutionAIAgents" },
  { name: "AI Analytics & Strategies", path: "SolutionAnalytics" },
  { name: "Cybersecurity Monitoring", path: "SolutionCybersecurity" }
];

const socialLinks = [
  { name: "Facebook", icon: Facebook, url: "#" },
  { name: "Instagram", icon: Instagram, url: "#" },
  { name: "LinkedIn", icon: Linkedin, url: "#" },
  { name: "X (Twitter)", icon: Twitter, url: "#" }
];

export default function Footer({ settings }) {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = createPageUrl("Home") + "#contact";
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* CTA Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4 leading-tight">
              Contact us today and let's transform your digital future together.
            </h3>
            <p className="text-slate-400 mb-4 text-sm">
              Feel free to reach out to collaborate with us, or simply have a chat.
            </p>
            <Button
              onClick={scrollToContact}
              variant="link"
              className="text-white hover:text-cyan-400 p-0 h-auto font-medium group"
            >
              Let's start a project
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-slate-400 text-sm mt-4">
              Don't like filling forms? Drop us a line via email.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Navigation</h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={createPageUrl(link.path)}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Our Solutions</h4>
            <ul className="space-y-3">
              {solutionLinks.map((solution) => (
                <li key={solution.name}>
                  <Link
                    to={createPageUrl(solution.path)}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {solution.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Social Media</h4>
            <ul className="space-y-3">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2"
                  >
                    <social.icon className="w-4 h-4" />
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>© 2024 {settings?.company_name || "BirajTech"}. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}