import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  Briefcase,
  CheckCircle,
  DollarSign,
  Clock,
  TrendingUp,
  Shield,
  Users,
  Award,
  Activity,
  ShieldCheck,
  Users2,
} from "lucide-react";

function Careers() {
  // 1. References for the different sections
  const rolesRef = useRef(null); // For the "Available Positions" section
  const formRef = useRef(null); // For the "Apply Now" form section

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    qualification: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // 2. Scroll functions
  const scrollToRoles = () => {
    rolesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToForm = (positionTitle = "") => {
    if (positionTitle) {
      setFormData((prev) => ({ ...prev, position: positionTitle }));
    }
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const positions = [
    { title: "Staff Nurses (GNM / B.Sc / ANM)", department: "Nursing" },
    { title: "Home Care Nurses", department: "Nursing" },
    { title: "Nursing Assistants / Care Takers", department: "Care Services" },
    { title: "Physiotherapists", department: "Therapy" },
    { title: "Rehabilitation Assistants", department: "Therapy" },
    { title: "Patient Care Attendants", department: "Care Services" },
    { title: "Ward Boys / Helpers", department: "Support Staff" },
    { title: "Home Visit Care Providers", department: "Home Care" },
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: "Attractive Salary",
      description: "Competitive compensation packages",
    },
    {
      icon: Clock,
      title: "Flexible Duty Timings",
      description: "Work-life balance friendly schedules",
    },
    {
      icon: Shield,
      title: "Safe Environment",
      description: "Safe and supportive work culture",
    },
    {
      icon: TrendingUp,
      title: "Skill Development",
      description: "Training and professional growth",
    },
    {
      icon: Users,
      title: "Career Growth",
      description: "Opportunities for advancement",
    },
    {
      icon: Award,
      title: "Recognition",
      description: "Performance-based rewards",
    },
  ];

  const requirements = [
    "Relevant qualification or certification",
    "Experience preferred (Freshers can also apply)",
    "Good communication skills",
    "Compassionate and patient-friendly attitude",
    "Willingness to work in home care & rehabilitation services",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          position: formData.position,
          experience: formData.experience,
          qualification: formData.qualification,
          message: formData.message,
          to_name: "Atharva HR Team",
        },
        "YOUR_PUBLIC_KEY",
      );
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        position: "",
        experience: "",
        qualification: "",
        message: "",
      });
    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-blue-900 py-12 md:py-16">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-md border border-white/30 mb-4">
                <Award size={14} className="text-white" />
                <span className="text-white font-bold uppercase tracking-widest text-[10px]">
                  Join Our Clinical Team
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                Excellence in{" "}
                <span className="text-blue-100">Home Healthcare</span> Starts
                with You.
              </h1>
              <p className="text-sm md:text-base text-blue-50 leading-relaxed max-w-md opacity-90">
                Be part of a mission-driven team dedicated to delivering
                hospital-grade clinical expertise.
              </p>
            </div>

            <div className="md:w-1/2 lg:w-2/5">
              <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 relative">
                <h3 className="text-blue-900 font-bold text-sm mb-6 flex items-center gap-2">
                  <span className="w-1 h-4 bg-blue-600 rounded-full"></span>
                  Professional Benefits
                </h3>
                <div className="grid gap-4">
                  {[
                    {
                      t: "Specialized Training",
                      d: "Upskill in ICU protocols.",
                      icon: <Activity size={18} />,
                    },
                    {
                      t: "Career Pathing",
                      d: "Staff nurse to clinical lead.",
                      icon: <ShieldCheck size={18} />,
                    },
                    {
                      t: "Supportive Culture",
                      d: "24/7 doctor support.",
                      icon: <Users2 size={18} />,
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                    >
                      <div className="text-blue-600 mt-1">{item.icon}</div>
                      <div>
                        <h4 className="text-[13px] font-bold text-slate-800">
                          {item.t}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-snug">
                          {item.d}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3. THIS BUTTON NOW SCROLLS TO THE ROLES SECTION */}
                <button
                  onClick={scrollToRoles}
                  className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold text-xs uppercase tracking-widest transition-all shadow-md"
                >
                  View Open Roles
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ROLES SECTION (Targeted by the button above) */}
      <section ref={rolesRef} className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Briefcase className="text-orange-600 mx-auto mb-4" size={48} />
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Available Positions
            </h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {positions.map((position, index) => (
              <div
                key={index}
                onClick={() => scrollToForm(position.title)}
                className="bg-gradient-to-br from-blue-50 to-orange-50 p-5 rounded-lg hover:shadow-md transition cursor-pointer group border border-blue-100/50"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-base font-bold text-blue-900 mb-1">
                      {position.title}
                    </h3>
                    <p className="text-xs text-gray-600">
                      {position.department}
                    </p>
                  </div>
                  <span className="text-orange-600 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    Apply Now →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
              Benefits & Perks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center"
                >
                  <benefit.icon
                    className="text-orange-600 mx-auto mb-4"
                    size={40}
                  />
                  <h3 className="text-base font-bold text-blue-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY SECTION */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8 text-center">
              Eligibility Criteria
            </h2>
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 p-8 rounded-xl">
              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle
                      className="text-green-600 flex-shrink-0 mt-0.5"
                      size={20}
                    />
                    <span className="text-sm text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM SECTION */}
      <section ref={formRef} className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                Apply Now
              </h2>
              <p className="text-sm md:text-base text-gray-600">
                Fill out the form below to submit your application
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                      placeholder="+91 1234567890"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Position Applied For *
                  </label>
                  <select
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                  >
                    <option value="">Select a position</option>
                    {positions.map((pos, idx) => (
                      <option key={idx} value={pos.title}>
                        {pos.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Years of Experience *
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    placeholder="e.g., 2 years"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-lg font-semibold transition disabled:bg-gray-400 text-sm"
                >
                  {isSubmitting
                    ? "Submitting Application..."
                    : "Submit Application"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Careers;
