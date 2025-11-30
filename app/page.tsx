"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || "Thank you! We'll contact you soon!");
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      } else {
        alert(data.error || "Failed to submit quote request. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to submit quote request. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header/Nav */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b-4 border-yellow-500">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🚪</div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Bay State Door Pros</h1>
                <p className="text-sm text-slate-500 font-medium">Professional Door Installation • Eastern MA</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <div className="text-xs text-slate-500 uppercase tracking-wide">Call Now</div>
                <div className="text-lg font-bold text-slate-800">(978) 967-6724</div>
              </div>
              <a
                href="tel:+19789676724"
                className="px-6 py-3 bg-yellow-500 text-slate-900 rounded-lg font-bold hover:bg-yellow-400 transition-colors shadow-md"
              >
                📞 <span className="hidden md:inline">Get Quote</span><span className="md:hidden">Call</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-5xl font-bold mb-6">
              Expert Door Installation Services
            </h2>
            <p className="text-xl mb-4 text-blue-100">
              Serving Greater Boston, North Shore, South Shore, and Worcester areas with professional residential door installation.
            </p>
            <p className="text-lg mb-8 text-blue-200">
              We install doors from Lowes, Home Depot, and all major retailers. Bring your own door or we can help you choose the perfect one!
            </p>
            <div className="flex gap-4">
              <a
                href="#quote"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-colors text-lg"
              >
                Get Free Quote
              </a>
              <a
                href="#services"
                className="px-8 py-4 bg-blue-700 text-white border-2 border-white rounded-lg font-bold hover:bg-blue-800 transition-colors text-lg"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🛡️</div>
              <div>
                <div className="font-bold text-lg">Fully Insured</div>
                <div className="text-slate-300 text-sm">Liability Coverage</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-4xl">✅</div>
              <div>
                <div className="font-bold text-lg">Licensed</div>
                <div className="text-slate-300 text-sm">MA Contractor</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-4xl">⭐</div>
              <div>
                <div className="font-bold text-lg">5-Star Rated</div>
                <div className="text-slate-300 text-sm">Customer Reviews</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-4xl">🔧</div>
              <div>
                <div className="font-bold text-lg">Expert Install</div>
                <div className="text-slate-300 text-sm">Professional Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Accent Bar */}
      <div className="h-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400"></div>

      {/* Service Area */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Proudly Serving Eastern Massachusetts</h3>
          <div className="flex flex-wrap justify-center gap-3 text-slate-700">
            <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">Greater Boston</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">North Shore</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">South Shore</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">Middlesex County</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">Worcester Area</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-800">Our Door Installation Services</h2>

          {/* Exterior Doors */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-blue-600">🚪 Exterior Doors</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/front-entry-door.jpg" alt="Front Entry Door Installation" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Front Entry Doors</h4>
                  <p className="text-sm text-slate-600">Craftsman and traditional styles with sidelights for stunning curb appeal</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/storm-door.jpg" alt="Storm Door Installation" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Storm Doors</h4>
                  <p className="text-sm text-slate-600">Weather protection with full or partial glass views</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/screen-door.jpg" alt="Screen Door Installation" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Screen Doors</h4>
                  <p className="text-sm text-slate-600">Lightweight doors for airflow while keeping bugs out</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/patio-sliding-door.jpg" alt="Patio Sliding Glass Doors" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Patio & Sliding Glass Doors</h4>
                  <p className="text-sm text-slate-600">Large glass panels for seamless indoor-outdoor living</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/french-doors.jpg" alt="French Doors Installation" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">French Doors</h4>
                  <p className="text-sm text-slate-600">Elegant double doors with glass panes that swing open</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/dutch-door.jpg" alt="Dutch Door" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Dutch Doors</h4>
                  <p className="text-sm text-slate-600">Split horizontally - top and bottom open separately for ventilation</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/barn-doors-exterior.jpg" alt="Exterior Barn Doors" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Barn Doors (Exterior)</h4>
                  <p className="text-sm text-slate-600">Large rustic sliding doors for farmhouse and modern exteriors</p>
                </div>
              </div>
              <ServiceCard
                title="Pivot Doors"
                description="Modern rotating doors on a central hinge"
                emoji="🔄"
                category="exterior"
              />
            </div>
          </div>

          {/* Fence Gates & Doors */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-purple-600">🚧 Fence Gates & Doors</h3>
            <p className="text-slate-600 mb-8 text-lg">
              Professional fence gate installation for residential properties. From simple garden gates to large double gates for driveways.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/fence-gate-jeff.jpg" alt="White Double Fence Gate Installation" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Double Fence Gate</h4>
                  <p className="text-sm text-slate-600">White vinyl double gate with black hardware - clean and secure</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/privacy-fence-gate.jpg" alt="Cedar Privacy Fence Gate" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Privacy Fence Gates</h4>
                  <p className="text-sm text-slate-600">Matching gates for privacy fencing with secure latches</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/garden-gate.jpg" alt="Wooden Garden Gate" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Garden Gates</h4>
                  <p className="text-sm text-slate-600">Decorative and functional gates for garden access</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/driveway-gate.jpg" alt="Wrought Iron Driveway Gate" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Driveway Gates</h4>
                  <p className="text-sm text-slate-600">Large double gates for vehicle and pedestrian access</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/side-yard-gate.jpg" alt="Side Yard Gate" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Side Yard Gates</h4>
                  <p className="text-sm text-slate-600">Secure access gates for side yards and utility areas</p>
                </div>
              </div>
              <ServiceCard
                title="Gate Hardware"
                description="Hinges, latches, locks, and handles for gates"
                emoji="🔧"
                category="hardware"
              />
            </div>
          </div>

          {/* Interior Doors */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-green-600">🏠 Interior Doors</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/panel-doors.jpg" alt="Panel Door Styles" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Panel Doors</h4>
                  <p className="text-sm text-slate-600">Classic designs including 2-panel, 6-panel, shaker, and craftsman styles</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/flush-doors.jpg" alt="Modern Flush Doors" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Flush Doors</h4>
                  <p className="text-sm text-slate-600">Flat, smooth surface with modern minimalist aesthetic in various finishes</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/pocket-doors.jpg" alt="Pocket Doors Installation" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Pocket Doors</h4>
                  <p className="text-sm text-slate-600">Space-saving doors that slide into the wall cavity - single or double</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/bifold-doors.jpg" alt="Bifold Doors" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Bifold Doors</h4>
                  <p className="text-sm text-slate-600">Folding panel sections for closets, patios, and room dividers</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/accordion-doors.jpg" alt="Accordion Doors" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Accordion Doors</h4>
                  <p className="text-sm text-slate-600">Flexible folding panels that save space - perfect for room dividers</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/louvered-doors.jpg" alt="Louvered Doors" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Louvered Doors</h4>
                  <p className="text-sm text-slate-600">Slatted panels for ventilation in closets and utility rooms</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/barn-doors.jpg" alt="Barn Doors" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Barn Doors (Interior)</h4>
                  <p className="text-sm text-slate-600">Rustic sliding doors with modern hardware for farmhouse style</p>
                </div>
              </div>
            </div>
          </div>

          {/* Door Accessories & Hardware */}
          <div>
            <h3 className="text-3xl font-bold mb-8 text-slate-700">🔧 Door Accessories & Hardware</h3>
            <p className="text-slate-600 mb-8 text-lg">
              Don't need a full door installation? We also install and replace door hardware and accessories!
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceCard
                title="Door Handles & Knobs"
                description="Replace or upgrade door handles, knobs, and lever sets"
                image="/door-handles-knobs.jpg"
                emoji="🎛️"
                category="hardware"
              />
              <ServiceCard
                title="Deadbolts & Locks"
                description="Security hardware installation for peace of mind"
                image="/deadbolts-locks.jpg"
                emoji="🔒"
                category="hardware"
              />
              <ServiceCard
                title="Glass Inserts & Glazing"
                description="Add decorative or privacy glass to existing doors"
                image="/glass-inserts-glazing.jpg"
                emoji="✨"
                category="hardware"
              />
              <ServiceCard
                title="Door Knockers"
                description="Classic or modern door knockers for elegant entryways"
                image="/door-knockers.jpg"
                emoji="🔔"
                category="hardware"
              />
              <ServiceCard
                title="Peepholes & Viewers"
                description="Security viewers to see who's at your door"
                image="/peepholes-viewers.jpg"
                emoji="👁️"
                category="hardware"
              />
              <ServiceCard
                title="Weatherstripping"
                description="Energy-efficient seals to keep drafts out"
                emoji="🌬️"
                category="hardware"
              />
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/coat-hooks.jpg" alt="Coat Hooks and Robe Hooks" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Coat Hooks & Robe Hooks</h4>
                  <p className="text-sm text-slate-600">Cast iron, brass, and nickel hooks for entryways and bathrooms</p>
                </div>
              </div>
              <ServiceCard
                title="Kickplates"
                description="Protective plates to prevent scuffs and damage"
                emoji="🛡️"
                category="hardware"
              />
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/thresholds-sweeps.jpg" alt="Door Thresholds and Sweeps" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Thresholds & Door Sweeps</h4>
                  <p className="text-sm text-slate-600">Aluminum thresholds and sweeps for weather sealing</p>
                </div>
              </div>
              <ServiceCard
                title="Hinges"
                description="Replace worn hinges or upgrade to decorative styles"
                emoji="🔩"
                category="hardware"
              />
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/mail-slots.jpg" alt="Brass Mail Slot" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Mail Slots</h4>
                  <p className="text-sm text-slate-600">Brass and nickel mail slots for convenient delivery</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/door-stops.jpg" alt="Door Stops and Holders" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Door Stops & Holders</h4>
                  <p className="text-sm text-slate-600">Spring, dome, and magnetic stops to protect walls</p>
                </div>
              </div>
            </div>
          </div>

          {/* Millwork & Accent Walls */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold mb-4 text-amber-600">🪵 Millwork & Accent Walls</h3>
            <p className="text-slate-600 mb-8 text-lg">Complete your door installation with matching millwork and accent walls.</p>
            
            {/* Gallery Images */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/accent-wall-shiplap.jpg" alt="Shiplap Accent Wall" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Shiplap Accent Wall</h4>
                  <p className="text-sm text-slate-600">Commercial elevator surround with vertical paneling</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/millwork-after-1.jpg" alt="Complete Room Finish" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Complete Room Finish</h4>
                  <p className="text-sm text-slate-600">Fresh walls, trim, and ceiling fan</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="/millwork-drywall.jpg" alt="Drywall & Ceiling" className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h4 className="font-bold">Drywall & Ceiling</h4>
                  <p className="text-sm text-slate-600">Professional drywall installation</p>
                </div>
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Safety Commitment Section */}
      <section className="py-16 bg-gradient-to-r from-slate-800 to-slate-900 text-white relative overflow-hidden">
        {/* Safety stripe pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'repeating-linear-gradient(45deg, #fbbf24 0, #fbbf24 10px, transparent 10px, transparent 20px)'}}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-1 w-16 bg-yellow-500"></div>
            <div className="text-5xl">⚠️</div>
            <h2 className="text-3xl md:text-4xl font-bold text-center">Our Commitment to Safety</h2>
            <div className="text-5xl">🦺</div>
            <div className="h-1 w-16 bg-yellow-500"></div>
          </div>

          <p className="text-center text-slate-300 text-lg max-w-3xl mx-auto mb-12">
            At Bay State Door Pros, safety isn't just a policy — it's our foundation. Every professional job starts with safety, and we maintain the highest standards to protect our team, our clients, and their property.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-slate-700/50 backdrop-blur rounded-lg p-6 border border-slate-600 hover:border-yellow-500 transition-colors">
              <div className="text-4xl mb-4">🥽</div>
              <h3 className="font-bold text-lg mb-2 text-yellow-400">PPE Compliance</h3>
              <p className="text-slate-300 text-sm">Safety glasses, gloves, and appropriate protective equipment on every job site</p>
            </div>

            <div className="bg-slate-700/50 backdrop-blur rounded-lg p-6 border border-slate-600 hover:border-yellow-500 transition-colors">
              <div className="text-4xl mb-4">🧹</div>
              <h3 className="font-bold text-lg mb-2 text-yellow-400">Clean Work Site</h3>
              <p className="text-slate-300 text-sm">Daily cleanup and debris removal to maintain a safe, organized workspace</p>
            </div>

            <div className="bg-slate-700/50 backdrop-blur rounded-lg p-6 border border-slate-600 hover:border-yellow-500 transition-colors">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-bold text-lg mb-2 text-yellow-400">Tool Safety</h3>
              <p className="text-slate-300 text-sm">Properly maintained power tools with safety guards, following manufacturer guidelines</p>
            </div>

            <div className="bg-slate-700/50 backdrop-blur rounded-lg p-6 border border-slate-600 hover:border-yellow-500 transition-colors">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="font-bold text-lg mb-2 text-yellow-400">Risk Assessment</h3>
              <p className="text-slate-300 text-sm">Pre-job site evaluation to identify and address potential hazards before work begins</p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 bg-green-600/20 border border-green-500/50 rounded-full px-4 py-2">
              <span className="text-green-400">✓</span>
              <span>Fully Insured</span>
            </div>
            <div className="flex items-center gap-2 bg-green-600/20 border border-green-500/50 rounded-full px-4 py-2">
              <span className="text-green-400">✓</span>
              <span>OSHA Aware</span>
            </div>
            <div className="flex items-center gap-2 bg-green-600/20 border border-green-500/50 rounded-full px-4 py-2">
              <span className="text-green-400">✓</span>
              <span>Zero Incident Goal</span>
            </div>
            <div className="flex items-center gap-2 bg-green-600/20 border border-green-500/50 rounded-full px-4 py-2">
              <span className="text-green-400">✓</span>
              <span>Property Protection</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-800">Why Choose Bay State Door Pros?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🔧"
              title="Expert Installation"
              description="Professional door installation with attention to detail and precision"
            />
            <FeatureCard
              icon="🤝"
              title="Structural Partnership"
              description="For jobs requiring structural changes, we partner with licensed contractors for permits and framing"
            />
            <FeatureCard
              icon="📍"
              title="Local Service"
              description="Serving Eastern Massachusetts with prompt, reliable service"
            />
            <FeatureCard
              icon="✅"
              title="Quality Guarantee"
              description="Professional workmanship on every installation"
            />
            <FeatureCard
              icon="💰"
              title="Fair Pricing"
              description="Competitive rates with transparent, upfront quotes"
            />
            <FeatureCard
              icon="📞"
              title="Responsive Communication"
              description="Quick response times and clear communication throughout your project"
            />
          </div>
        </div>
      </section>

      {/* Where to Shop */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-slate-800">Buy Your Door Anywhere</h2>
          <p className="text-center text-slate-600 mb-12 text-lg max-w-3xl mx-auto">
            Choose your perfect door from any retailer, and we'll handle the professional installation.
          </p>

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-3">We Install Doors From Anywhere</h3>
            <p className="text-lg mb-4">
              Lowes • Home Depot • Amazon • Wayfair • Local Lumber Yards • Custom Manufacturers • Anywhere You Shop
            </p>
            <p className="text-blue-100">
              Already purchased your door? Perfect! Give us a call and we'll schedule your professional installation.
            </p>
          </div>

        </div>
      </section>

      {/* Quote Form */}
      <section id="quote" className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8">Get Your Free Quote</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 text-slate-800">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2">Service Needed</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select a service...</option>
                  <option value="entry">Front Entry Door</option>
                  <option value="storm">Storm Door</option>
                  <option value="patio">Patio/Sliding Glass Door</option>
                  <option value="french">French Doors</option>
                  <option value="interior">Interior Doors</option>
                  <option value="barn">Barn Door</option>
                  <option value="fence">Fence Gates & Doors</option>
                  <option value="accessories">Door Accessories & Hardware</option>
                  <option value="millwork">Millwork & Accent Walls</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2">Project Details</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors text-lg"
              >
                Request Free Quote
              </button>
              <p className="text-sm text-slate-600 mt-4 text-center">
                TODO: Configure form submission endpoint
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Bay State Door Pros, Inc.</h3>
              <p className="text-slate-400">Professional residential door installation serving Eastern Massachusetts</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Service Area</h3>
              <ul className="text-slate-400 space-y-2">
                <li>Greater Boston</li>
                <li>North Shore & South Shore</li>
                <li>Middlesex County</li>
                <li>Worcester Area</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <div className="text-slate-400 space-y-2">
                <p>📞 (978) 967-6724</p>
                <p>✉️ info@baystatedoors.boston</p>
                <p className="text-xs text-slate-400 mt-4">CSL License #106-909</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400 text-sm">
            <p>© {new Date().getFullYear()} Bay State Door Pros, Inc. All rights reserved.</p>
            <p className="mt-2">Licensed & Insured • Serving Massachusetts</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({
  title,
  description,
  image,
  emoji = "🚪",
  category = "exterior"
}: {
  title: string;
  description: string;
  image?: string;
  emoji?: string;
  category?: "exterior" | "interior" | "hardware" | "millwork";
}) {
  const gradients = {
    exterior: "from-blue-500 to-blue-700",
    interior: "from-green-500 to-teal-600",
    hardware: "from-slate-500 to-slate-700",
    millwork: "from-amber-500 to-amber-700"
  };

  const textColors = {
    exterior: "text-blue-100",
    interior: "text-green-100",
    hardware: "text-slate-300",
    millwork: "text-amber-100"
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-slate-200 overflow-hidden">
      {image ? (
        <div className="h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div className={`h-48 bg-gradient-to-br ${gradients[category]} flex items-center justify-center`}>
          <div className="text-center p-6">
            <div className="text-6xl mb-2">{emoji}</div>
            <p className="text-white font-bold text-sm">{title}</p>
            <p className={`${textColors[category]} text-xs mt-1`}>Photo placeholder</p>
          </div>
        </div>
      )}
      <div className="p-6">
        <h4 className="text-lg font-bold mb-2 text-slate-800">{title}</h4>
        <p className="text-slate-600 text-sm">{description}</p>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h4 className="text-xl font-bold mb-2 text-slate-800">{title}</h4>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}


