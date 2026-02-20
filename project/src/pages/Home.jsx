import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Users,
  Award,
  Clock,
  Phone,
  CheckCircle,
  ArrowRight,
  Stethoscope,
  Activity,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Plus,
  ChevronDown,
} from "lucide-react";

function Home() {
  // --- STATES ---
  const [currentSlide, setCurrentSlide] = useState(0); // For Hero
  const [activeService, setActiveService] = useState(0); // For Specializations

  const heroSlides = [
    {
      title: "Critical ICU Care",
      subtitle: "Hospital-grade intensive care in the comfort of your home.",
      image:
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80",
      accent: "border-orange-500",
    },
    {
      title: "Elderly Compassion",
      subtitle: "Dedicated support for the ones who raised you.",
      image:
        "https://images.pexels.com/photos/3768114/pexels-photo-3768114.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      accent: "border-blue-500",
    },
    {
      title: "Post-Surgical Rehab",
      subtitle: "Expert physiotherapy to get you back on your feet faster.",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80",
      accent: "border-green-500",
    },
  ];

  const servicesData = [
    {
      title: "Home ICU",
      img: "https://images.pexels.com/photos/3825539/pexels-photo-3825539.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Hospital-grade intensive care with 24/7 monitoring.",
    },
    {
      title: "Geriatric Care",
      img: "https://images.pexels.com/photos/7551607/pexels-photo-7551607.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Compassionate support and medical aid for seniors.",
    },
    {
      title: "Orthopedic Rehab",
      img: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Expert physiotherapy to regain mobility faster.",
    },
    {
      title: "Pediatric Support",
      img: "https://images.pexels.com/photos/1183434/pexels-photo-1183434.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Specialized medical care for children at home.",
    },
  ];

  // Hero Auto-timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1,
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Specialization Nav Logic
  const nextService = () => {
    setActiveService((prev) =>
      prev === servicesData.length - 1 ? 0 : prev + 1,
    );
  };

  const prevService = () => {
    setActiveService((prev) =>
      prev === 0 ? servicesData.length - 1 : prev - 1,
    );
  };

  return (
    <div className="bg-white overflow-x-hidden font-sans">
      {/* --- 1. RESPONSIVE HERO SLIDER --- */}
      <section className="relative h-[85vh] md:h-[90vh] overflow-hidden bg-slate-900">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-20" : "opacity-0 z-10"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-blue-900/90 via-blue-900/60 md:via-blue-900/40 to-transparent z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            <div className="container mx-auto px-4 md:px-6 absolute inset-0 z-20 flex flex-col justify-center">
              <div
                className={`max-w-2xl border-l-4 ${slide.accent} pl-5 md:pl-8 transform transition-all duration-700 ${index === currentSlide ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}
              >
                <h2 className="text-orange-500 font-bold tracking-[0.1em] md:tracking-[0.2em] uppercase mb-2 md:mb-4 text-sm md:text-base">
                  Atharva Home Healthcare
                </h2>
                <h1 className="text-3xl md:text-7xl font-black text-white mb-4 md:mb-6 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-base md:text-xl text-blue-100 mb-8 md:mb-10 leading-relaxed line-clamp-3 md:line-clamp-none">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-center transition-all shadow-xl"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/services"
                    className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-center hover:bg-white/20 transition-all"
                  >
                    Our Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {heroSlides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === currentSlide ? "w-8 bg-orange-500" : "w-2 bg-white/50"}`}
            />
          ))}
        </div>
      </section>

      {/* --- 2. THE ATHARVA DIFFERENCE --- */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80"
                alt="Nurse caring"
                className="rounded-2xl md:rounded-3xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-4 md:-bottom-10 md:-right-10 bg-orange-600 p-4 md:p-8 rounded-2xl text-white shadow-2xl">
                <p className="text-2xl md:text-4xl font-black">15+</p>
                <p className="text-xs font-bold uppercase tracking-widest leading-tight">
                  Years of Clinical <br /> Excellence
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-orange-600 font-black uppercase tracking-widest mb-2 md:mb-4 text-sm">
                Why Families Trust Us
              </h3>
              <h2 className="text-3xl md:text-5xl font-bold text-blue-900 mb-6 md:mb-8 leading-tight">
                Beyond Just Nursing: Professional Medical Care.
              </h2>
              <div className="space-y-6">
                {[
                  {
                    t: "Multi-Disciplinary Team",
                    d: "Direct access to doctors, nurses, and therapists in one coordinated plan.",
                  },
                  {
                    t: "Hospital Grade Equipment",
                    d: "We provide ventilators, monitors, and specialized beds for home use.",
                  },
                  {
                    t: "Real-time Reporting",
                    d: "Live digital updates for family members via our dedicated care portal.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-blue-50 p-2 md:p-3 rounded-xl h-fit">
                      <ShieldCheck className="text-blue-900" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold text-blue-900">
                        {item.t}
                      </h4>
                      <p className="text-sm md:text-base text-gray-600">
                        {item.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. SPECIALIZATIONS --- */}
      <section className="py-16 bg-blue-950 text-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-64 bg-orange-500/10 blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 text-center mb-12 relative z-10">
          <h2 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">
            Our Specializations
          </h2>
          <p className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px]">
            Medical Excellence at Home
          </p>
        </div>

        <div className="relative h-[480px] flex flex-col items-center justify-start z-20">
          <div className="relative w-[280px] h-[360px] mb-12 transform-gpu">
            {servicesData.map((service, i) => {
              const isActive = i === activeService;
              const isNext = i === (activeService + 1) % servicesData.length;
              const isPrev =
                i ===
                (activeService - 1 + servicesData.length) % servicesData.length;

              let style = "opacity-0 scale-75 z-0 pointer-events-none";

              if (isActive) {
                style =
                  "opacity-100 translate-y-0 rotate-0 scale-100 z-30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto";
              } else if (isNext) {
                style =
                  "opacity-60 translate-x-4 translate-y-4 rotate-3 scale-95 z-20";
              } else if (isPrev) {
                style =
                  "opacity-60 -translate-x-4 translate-y-4 -rotate-3 scale-95 z-20";
              }

              return (
                <div
                  key={i}
                  className={`absolute inset-0 transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1) transform-gpu ${style}`}
                >
                  <div className="w-full h-full relative rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900 shadow-2xl">
                    <img
                      src={service.img}
                      className="w-full h-full object-cover"
                      alt={service.title}
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${isActive ? "bg-gradient-to-t from-blue-950 via-blue-950/20 to-transparent" : "bg-blue-950/60"}`}
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-500 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                    >
                      <h4 className="text-xl font-black text-white mb-2 leading-tight">
                        {service.title}
                      </h4>
                      <p className="text-blue-100 text-[11px] leading-relaxed mb-5 line-clamp-2 opacity-80 font-medium">
                        {service.desc}
                      </p>
                      <Link
                        to="/contact"
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2.5 rounded-xl font-bold text-[11px] transition-all flex items-center justify-center gap-2 group shadow-lg"
                      >
                        View Specialization{" "}
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-8 relative z-[100] mt-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevService();
              }}
              className="group p-3 rounded-full bg-white/5 border border-white/10 hover:bg-orange-600 transition-all active:scale-90"
            >
              <ChevronLeft
                size={24}
                className="text-white group-hover:scale-110 transition-transform"
              />
            </button>
            <div className="flex gap-2.5">
              {servicesData.map((_, dot) => (
                <div
                  key={dot}
                  className={`h-1 rounded-full transition-all duration-500 ${dot === activeService ? "w-8 bg-orange-500" : "w-2 bg-white/20"}`}
                />
              ))}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextService();
              }}
              className="group p-3 rounded-full bg-white/5 border border-white/10 hover:bg-orange-600 transition-all active:scale-90"
            >
              <ChevronRight
                size={24}
                className="text-white group-hover:scale-110 transition-transform"
              />
            </button>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-16 bg-slate-50 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 opacity-[0.03] pointer-events-none">
          <Activity size={300} />
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-10 md:mb-12">
            <h3 className="text-orange-600 font-black uppercase tracking-[0.1em] text-4xl mb-2">
              Why Choose Us
            </h3>
            <div className="h-1 w-12 bg-blue-900 rounded-full mb-3"></div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">
              Clinical Excellence • 24/7 Vigilance
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-10 items-start">
            {/* Left Content - Reduced Margins */}
            <div className="lg:w-1/2 lg:sticky lg:top-20">
              <div className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[10px] font-black uppercase tracking-widest mb-4">
                The Atharva Advantage
              </div>

              <h2 className="text-2xl md:text-4xl font-bold text-blue-900 mb-4 leading-tight">
                Setting the Gold Standard in{" "}
                <span className="text-orange-600">Home ICU.</span>
              </h2>

              <p className="text-base text-slate-600 mb-6 max-w-md leading-relaxed">
                We replicate the hospital ecosystem at home. From advanced
                telemetry to multidisciplinary rounds, we prioritize patient
                safety above all.
              </p>

              {/* Compact Clinical Badge */}
              <div className="flex items-center gap-3 p-4 bg-blue-900 rounded-2xl text-white shadow-lg max-w-xs">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <ShieldCheck className="text-orange-500" size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold">NABH Protocol Compliant</p>
                  <p className="text-[9px] opacity-70 uppercase">
                    Verified Safety Standards
                  </p>
                </div>
              </div>
            </div>

            {/* Right Content: Tighter Vertical Steps */}
            <div className="lg:w-1/2 space-y-8 relative">
              {/* The Vertical Line */}
              <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-200 hidden md:block" />

              {[
                {
                  icon: <Activity size={18} />,
                  t: "24/7 Remote Monitoring",
                  d: "Central command center monitors vitals in real-time, alerting doctors instantly.",
                },
                {
                  icon: <Users size={18} />,
                  t: "Medical Care Rounds",
                  d: "Weekly virtual rounds involving consultants and the clinical director.",
                },
                {
                  icon: <Stethoscope size={18} />,
                  t: "Rapid Response Protocol",
                  d: "In-house ambulance coordination and emergency kits kept on-site.",
                },
                {
                  icon: <CheckCircle size={18} />,
                  t: "Zero-Infection Guarantee",
                  d: "Strict sterilization and PPE management to prevent infections at home.",
                },
              ].map((item, i) => (
                <div key={i} className="relative md:pl-14 group">
                  {/* Smaller Step Icon */}
                  <div className="absolute left-0 top-0 w-10 h-10 rounded-xl bg-white border-2 border-slate-100 flex items-center justify-center z-10 group-hover:border-orange-500 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-sm">
                    {item.icon}
                  </div>

                  <div className="pt-1">
                    <h4 className="text-lg font-bold text-blue-950 mb-1 group-hover:text-orange-600 transition-colors">
                      {item.t}
                    </h4>
                    <p className="text-slate-500 leading-relaxed text-sm">
                      {item.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. FAQ / KNOWLEDGE HUB SECTION --- */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-600 block mb-4">
              Common Queries
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 tracking-tighter leading-none mb-6">
              KNOWLEDGE{" "}
              <span className="text-slate-200 italic font-light">HUB.</span>
            </h2>
            <div className="h-1 w-12 bg-orange-500 mx-auto rounded-full"></div>
          </div>

          {/* Single Column FAQ List */}
          <div className="space-y-4">
            {[
              {
                tag: "Clinical Safety",
                q: "Is home ICU care as safe as a hospital?",
                a: "For stabilized patients, yes. We replicate the hospital ecosystem with 24/7 remote telemetry and ACLS-certified nursing, which significantly reduces the risk of hospital-acquired infections.",
              },
              {
                tag: "Emergency Response",
                q: "How do you handle acute medical events?",
                a: "We maintain on-site emergency kits and 24/7 command center connectivity. Our protocols trigger immediate ambulance dispatch if vitals deviate from safe thresholds.",
              },
              {
                tag: "Equipment",
                q: "What medical hardware is deployed?",
                a: "We provide complete ICU setups: motorized beds, ventilators, multi-para monitors, infusion pumps, and oxygen support—all installed by clinical technicians.",
              },
              {
                tag: "Insurance",
                q: "Will my insurance cover these services?",
                a: "Most modern private policies cover 'Domiciliary Hospitalization.' We provide all necessary NABH-compliant documentation and nursing charts to assist your reimbursement.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group border border-slate-100 bg-slate-50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-orange-300"
              >
                <summary className="flex items-center justify-between p-6 md:p-8 cursor-pointer list-none outline-none">
                  <div>
                    <span className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-500 block mb-2 opacity-70">
                      0{i + 1} — {faq.tag}
                    </span>
                    <h4 className="text-base md:text-lg font-bold text-blue-950 tracking-tight">
                      {faq.q}
                    </h4>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-blue-950 group-open:bg-blue-950 group-open:text-white transition-all">
                    <Plus
                      size={14}
                      className="group-open:rotate-45 transition-transform"
                    />
                  </div>
                </summary>
                <div className="px-8 md:px-12 pb-8">
                  <p className="text-sm text-slate-500 leading-relaxed border-l-2 border-orange-500 pl-6 py-1">
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. PROFESSIONAL CTA SECTION --- */}
      <section className="py-12 md:py-20 bg-orange relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-600 skew-x-12 translate-x-20 opacity-10 hidden lg:block"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[2rem] md:rounded-[4rem] p-8 md:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/20 text-orange-500 text-[10px] font-bold uppercase tracking-widest mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                  Direct Consultation
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-blue-900 mb-6 tracking-tighter leading-[0.9]">
                  Ready to bring <br />
                  <span className="text-orange-500">Care Home?</span>
                </h2>
                <p className="text-gray-600 text-base md:text-lg mb-8 max-w-md font-medium">
                  Speak with our clinical director today to evaluate eligibility
                  and setup a personalized ICU care plan.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <a
                    href="tel:+1234567890"
                    className="flex items-center gap-3 bg-white text-blue-950 px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all"
                  >
                    <Phone size={16} /> +123 456 7890
                  </a>
                  <span className="text-blue-100/40 text-[10px] uppercase font-bold tracking-widest">
                    Available 24/7 for Emergencies
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl shadow-black/20">
                <h4 className="text-blue-950 font-black text-xl mb-6 tracking-tight">
                  Request a Callback
                </h4>
                <form className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Patient/Caller Name"
                      className="w-full bg-slate-50 border border-slate-200 text-blue-950 px-5 py-4 rounded-xl outline-none focus:border-orange-500 transition-all text-sm font-medium"
                    />
                    <input
                      type="tel"
                      placeholder="Contact Number"
                      className="w-full bg-slate-50 border border-slate-200 text-blue-950 px-5 py-4 rounded-xl outline-none focus:border-orange-500 transition-all text-sm font-medium"
                    />
                  </div>
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-500 px-5 py-4 rounded-xl outline-none focus:border-orange-500 transition-all text-sm font-medium appearance-none">
                    <option>Select Required Service</option>
                    <option>Home ICU Setup</option>
                    <option>Geriatric Care</option>
                    <option>Post-Surgical Rehab</option>
                  </select>
                  <button className="w-full bg-orange-600 text-white py-5 rounded-xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-blue-950 transition-all shadow-xl shadow-orange-600/20 active:scale-95">
                    Submit Request
                  </button>
                </form>
                <p className="text-center text-[9px] text-slate-400 mt-6 uppercase font-bold tracking-widest">
                  Personal data is encrypted and HIPAA compliant
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
