import React from "react";
import { ShieldCheck, Users, Clock, ThumbsUp } from "lucide-react";

export default function TrustSignals() {
  const signals = [
    {
      icon: <Users className="w-8 h-8 text-mint" />,
      title: "100+ Happy Clients",
      description: "Across Bengaluru homes & offices",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-mint" />,
      title: "Established 2018",
      description: "Years of professional experience",
    },
    {
      icon: <Clock className="w-8 h-8 text-mint" />,
      title: "Fast Response",
      description: "We typically reply within minutes",
    },
    {
      icon: <ThumbsUp className="w-8 h-8 text-mint" />,
      title: "Premium Quality",
      description: "Durable films with expert installation",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-gray-100 mt-12 mb-8">
      {signals.map((signal, index) => (
        <div key={index} className="flex flex-col items-center text-center space-y-3">
          <div className="p-3 bg-mint/10 rounded-full">
            {signal.icon}
          </div>
          <div>
            <h4 className="font-semibold text-charcoal">{signal.title}</h4>
            <p className="text-sm text-gray-500 mt-1">{signal.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
