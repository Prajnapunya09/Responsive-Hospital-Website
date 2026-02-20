import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Stethoscope,
  Activity,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeView, setActiveView] = useState("default");

  const services = [
    "Home Nursing Care",
    "Elderly & Bedridden Patient Care",
    "Post-Operative Care",
    "Physiotherapy & Rehabilitation",
    "Mother & Baby Care",
    "ICU & Critical Care at Home",
    "Medical Equipment Support",
    "General Inquiry",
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
          service: formData.service,
          message: formData.message,
          to_name: "Atharva Home Nursing",
        },
        "YOUR_PUBLIC_KEY",
      );

      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAction = () => {
    setActiveView("success");
    setTimeout(() => setActiveView("default"), 5000);
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-blue-900 py-10 md:py-14 border-b border-white/10">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* 1. LEFT: SYSTEM IDENTITY (Col 1-5) */}
            <div className="lg:col-span-5 border-l-2 border-orange-500 pl-8">
              <div className="flex items-center gap-2 mb-3">
                <Activity size={10} className="text-orange-500 animate-pulse" />
                <span className="text-[8px] font-black uppercase tracking-[0.5em] text-blue-200/50">
                  System Status: <span className="text-blue-200">Optimal</span>
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-[0.8] mb-6">
                HOME <br />
                <span className="text-orange-500">CRITICAL.</span>
              </h1>

              <p className="text-[9px] text-blue-100/40 font-bold uppercase tracking-[0.2em] leading-relaxed max-w-xs">
                Direct telemetry-linked ICU care & geriatric clinical
                management. Hospital-grade safety within residential
                environments.
              </p>
            </div>

            {/* 2. MIDDLE: LIVE SPECS (Col 6-8) */}
            <div className="lg:col-span-3 space-y-5">
              {[
                { label: "Deployment", value: "Rapid 4-Hour Setup" },
                { label: "Clinical Staff", value: "ACLS Certified" },
                { label: "Monitoring", value: "Real-time Tele-ICU" },
              ].map((stat, i) => (
                <div key={i} className="border-b border-white/5 pb-2">
                  <p className="text-[7px] font-black text-orange-500 uppercase tracking-widest">
                    {stat.label}
                  </p>
                  <p className="text-[11px] font-bold text-white tracking-wide">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* 3. RIGHT: INTERACTIVE CONSOLE (Col 9-12) */}
            <div className="lg:col-span-4 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl">
              {activeView === "default" ? (
                <div className="animate-in fade-in duration-500">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-blue-100">
                      Action Console
                    </span>
                    <Stethoscope size={14} className="text-orange-500" />
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={handleAction}
                      className="w-full flex items-center justify-between bg-white/5 border border-white/10 p-3 rounded-lg hover:bg-orange-500 hover:border-orange-500 transition-all group"
                    >
                      <span className="text-[9px] font-bold uppercase tracking-wider text-blue-100 group-hover:text-white">
                        Consult Director
                      </span>
                      <ArrowRight
                        size={12}
                        className="text-white/20 group-hover:text-white"
                      />
                    </button>

                    <button
                      onClick={handleAction}
                      className="w-full flex items-center justify-between bg-white/5 border border-white/10 p-3 rounded-lg hover:bg-orange-500 hover:border-orange-500 transition-all group"
                    >
                      <span className="text-[9px] font-bold uppercase tracking-wider text-blue-100 group-hover:text-white">
                        Request ICU Setup
                      </span>
                      <ArrowRight
                        size={12}
                        className="text-white/20 group-hover:text-white"
                      />
                    </button>

                    <a
                      href="tel:+123456789"
                      className="mt-3 flex items-center justify-center gap-3 bg-white text-blue-900 p-4 rounded-xl hover:bg-orange-500 hover:text-white transition-all"
                    >
                      <Phone size={14} strokeWidth={3} />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                        Live Voice Triage
                      </span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center animate-in zoom-in-95 duration-300">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={24} className="text-orange-500" />
                  </div>
                  <h4 className="text-white font-black text-[11px] uppercase tracking-[0.2em] mb-2">
                    Request Logged
                  </h4>
                  <p className="text-blue-100/40 text-[9px] uppercase tracking-widest leading-relaxed">
                    A clinical coordinator is <br /> reviewing your session.
                  </p>
                  <div className="mt-6 flex justify-center gap-1">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-1 h-1 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <p className="text-[7px] text-center text-blue-100/20 mt-4 uppercase font-bold tracking-[0.4em]">
                {activeView === "default"
                  ? "Encrypted Session"
                  : "Establishing Secure Link"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- NO CHANGES BELOW: REST OF YOUR CODE AS REQUESTED --- */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">
                Get In Touch
              </h2>
              <p className="text-sm text-gray-600 mb-8">
                We're here to help! Reach out to us through any of the following
                channels or fill out the contact form.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Phone className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-blue-900 mb-1">
                      Phone
                    </h3>
                    <p className="text-sm text-gray-600">
                      Available 24/7 for emergencies
                    </p>
                    <a
                      href="tel:+1234567890"
                      className="text-sm text-orange-600 font-semibold hover:underline"
                    >
                      +123 456 7890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Mail className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-blue-900 mb-1">
                      Email
                    </h3>
                    <p className="text-sm text-gray-600">
                      Send us your queries
                    </p>
                    <a
                      href="mailto:[email protected]"
                      className="text-sm text-orange-600 font-semibold hover:underline"
                    >
                      [email protected]
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <MapPin className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-blue-900 mb-1">
                      Location
                    </h3>
                    <p className="text-sm text-gray-600">
                      Home Care Services & Rehabilitation Centers
                      <br />
                      Area as per assignment
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Clock className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-blue-900 mb-1">
                      Working Hours
                    </h3>
                    <p className="text-sm text-gray-600">
                      Monday - Sunday: 24/7
                      <br />
                      Emergency Services: Always Available
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-br from-blue-50 to-orange-50 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-blue-900 mb-3">
                  Emergency Services
                </h3>
                <p className="text-xs text-gray-700 mb-4">
                  For immediate medical assistance or emergency home care
                  services, please call our 24/7 helpline.
                </p>
                <a
                  href="tel:+1234567890"
                  className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition text-sm"
                >
                  <Phone size={18} />
                  Call Emergency Line
                </a>
              </div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-blue-900 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-xs text-gray-600 mb-6">
                  Fill out the form and we'll get back to you within 24 hours
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name *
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

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email *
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
                        Phone *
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
                      Service Interested In *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-lg font-semibold transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>

                  {submitStatus === "success" && (
                    <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm">
                      Thank you for contacting us! We'll get back to you
                      shortly.
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                      There was an error sending your message. Please try again
                      or call us directly.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Immediate Assistance?
          </h2>
          <p className="text-sm md:text-base mb-6 max-w-2xl mx-auto">
            Our team is available 24/7 to assist you with any healthcare
            emergencies or urgent consultations
          </p>
          <a
            href="tel:+1234567890"
            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold transition text-base"
          >
            <Phone size={20} />
            Call Now: +123 456 7890
          </a>
        </div>
      </section>
    </div>
  );
}

export default Contact;
