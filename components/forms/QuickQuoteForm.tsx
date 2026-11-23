"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

type QuickQuoteFormProps = {
  serviceName?: string;
};

export default function QuickQuoteForm({ serviceName }: QuickQuoteFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    window.gtag?.("event", "generate_lead", {
      method: "quote_form",
      page_path: window.location.pathname,
      service: serviceName,
    });

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Construct WhatsApp link as fallback/primary action if no backend
      const message = `Hi, I want a quote for ${serviceName || 'Glass Film'}. Name: ${formData.name}, Phone: ${formData.phone}, Approx Area: ${formData.area} sqft.`;
      window.open(`https://wa.me/918088320993?text=${encodeURIComponent(message)}`, '_blank');
    }, 800);
  };

  if (submitted) {
    return (
      <div className="bg-mint/10 border border-mint/20 rounded-xl p-8 text-center h-full flex flex-col justify-center">
        <h3 className="text-2xl font-serif text-charcoal mb-2">Request Sent!</h3>
        <p className="text-gray-600 mb-6">
          Thank you! We&apos;ll be in touch shortly with your quote. Opening WhatsApp to continue the conversation...
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">Submit another request</Button>
      </div>
    );
  }

  const inputClasses = "flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors";

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-8 h-full">
      <h3 className="text-2xl font-serif text-charcoal mb-2">Get a Quick Quote</h3>
      <p className="text-gray-500 mb-6 text-sm">
        Fill out the form below or chat on WhatsApp. We typically reply within minutes.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input 
            id="name" 
            required 
            placeholder="Rajesh Kumar"
            className={inputClasses}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number / WhatsApp</label>
          <input 
            id="phone" 
            required 
            type="tel"
            placeholder="98765 43210"
            className={inputClasses}
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>
        <div>
          <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-1">Approximate Area (Sq.Ft)</label>
          <input 
            id="area" 
            placeholder="e.g. 150"
            type="number"
            className={inputClasses}
            value={formData.area}
            onChange={(e) => setFormData({...formData, area: e.target.value})}
          />
        </div>
        <Button 
          type="submit" 
          className="w-full bg-mint hover:bg-mint/90 text-white" 
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Get Free Quote on WhatsApp"}
        </Button>
      </form>
    </div>
  );
}
