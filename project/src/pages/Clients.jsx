import {
  Star,
  Quote,
  CheckCircle,
  Heart,
  Users,
  Award,
  TrendingUp,
} from "lucide-react";

function Clients() {
  const testimonials = [
    {
      name: "Mrs. Sharma",
      service: "Post-Operative Care",
      rating: 5,
      text: "The nursing staff was incredibly professional and caring. After my surgery, they made my recovery process smooth and comfortable. Highly recommended!",
      location: "Mumbai",
    },
    {
      name: "Mr. Patel",
      service: "Elderly Care",
      rating: 5,
      text: "Atharva provided excellent care for my elderly father. The caregivers were patient, respectful, and treated him with dignity. We are very grateful.",
      location: "Delhi",
    },
    {
      name: "Mrs. Reddy",
      service: "Mother & Baby Care",
      rating: 5,
      text: "The postnatal care I received was exceptional. The nurse was knowledgeable and supportive, helping me with breastfeeding and newborn care. Thank you!",
      location: "Bangalore",
    },
    {
      name: "Mr. Kumar",
      service: "Physiotherapy",
      rating: 5,
      text: "The physiotherapist helped me regain my mobility after an accident. The exercises and therapy sessions were tailored to my needs. Excellent service!",
      location: "Chennai",
    },
    {
      name: "Mrs. Verma",
      service: "Home Nursing",
      rating: 5,
      text: "Professional, punctual, and caring nurses. They managed my mother's diabetes and blood pressure monitoring perfectly. Very satisfied with the service.",
      location: "Pune",
    },
    {
      name: "Mr. Singh",
      service: "ICU Care at Home",
      rating: 5,
      text: "When my father needed ICU-level care at home, Atharva came through with excellent medical support. The 24/7 monitoring gave us peace of mind.",
      location: "Hyderabad",
    },
  ];

  const clientTypes = [
    {
      icon: Users,
      title: "Families",
      count: "300+",
      description: "Families trust us for their loved ones care",
    },
    {
      icon: Heart,
      title: "Healthcare Facilities",
      count: "25+",
      description: "Partner hospitals and clinics",
    },
    {
      icon: Award,
      title: "Corporate Clients",
      count: "15+",
      description: "Companies providing employee healthcare benefits",
    },
    {
      icon: TrendingUp,
      title: "Satisfaction Rate",
      count: "98%",
      description: "Client satisfaction and retention rate",
    },
  ];

  const recognitions = [
    "ISO Certified Healthcare Services",
    "Recognized by State Health Department",
    "Member of Home Healthcare Association",
    "Award for Excellence in Patient Care",
    "Certified by National Accreditation Board",
    "Best Home Healthcare Provider 2023",
  ];

  return (
    <div>
      <section className="relative bg-white py-12 md:py-16 overflow-hidden">
        {/* Soft Background Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-20 hidden lg:block" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-10">
            {/* Left Side: Content */}
            <div className="lg:w-3/5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-5">
                <Users size={14} className="text-blue-600" />
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-700">
                  Community Trust
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-blue-950 mb-6 leading-[0.9] tracking-tighter">
                TRUSTED BY <br />
                <span className="text-orange-600 italic">HUNDREDS</span> OF
                FAMILIES.
              </h2>

              <p className="text-base md:text-lg text-slate-500 max-w-xl leading-relaxed border-l-4 border-slate-100 pl-6">
                Beyond medical charts and equipment, we measure our success by
                the smiles and recovery of our patients. Our commitment to
                excellence has made us a preferred partner for home healthcare.
              </p>

              {/* Quick Social Proof Bar */}
              <div className="flex flex-wrap items-center gap-6 mt-10">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                    >
                      <img
                        src={`https://i.pravatar.cc/100?img=${i + 10}`}
                        alt="client"
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-orange-600 flex items-center justify-center text-white text-[10px] font-bold">
                    +500
                  </div>
                </div>
                <div className="h-8 w-[1px] bg-slate-200 hidden sm:block" />
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Award
                        key={s}
                        size={12}
                        className="text-orange-500 fill-orange-500"
                      />
                    ))}
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-tighter text-slate-400">
                    4.9/5 Average Family Rating
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Featured Trust Card */}
            <div className="lg:w-2/5">
              <div className="relative">
                <div className="absolute -inset-4 bg-orange-100/50 rounded-[2rem] blur-2xl" />
                <div className="relative bg-blue-900 rounded-[2rem] p-8 shadow-2xl text-white overflow-hidden group">
                  <Heart
                    className="absolute -right-4 -bottom-4 text-white/5 group-hover:scale-125 transition-transform duration-700"
                    size={160}
                  />

                  <h4 className="text-xl font-bold mb-4 relative z-10">
                    Why they choose us?
                  </h4>
                  <ul className="space-y-4 relative z-10">
                    {[
                      "Personalized Care Plans",
                      "Verified Clinical Backgrounds",
                      "Compassionate Support Staff",
                      "Transparent Daily Reporting",
                    ].map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-sm font-medium text-blue-100"
                      >
                        <CheckCircle size={16} className="text-orange-500" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button className="mt-8 w-full bg-white text-blue-900 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all">
                    View Testimonials
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientTypes.map((client, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-orange-50 p-6 rounded-xl text-center hover:shadow-lg transition"
              >
                <client.icon
                  className="text-orange-600 mx-auto mb-3"
                  size={40}
                />
                <div className="text-3xl font-bold text-blue-900 mb-2">
                  {client.count}
                </div>
                <h3 className="text-base font-bold text-blue-800 mb-2">
                  {client.title}
                </h3>
                <p className="text-xs text-gray-600">{client.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Client Testimonials
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              Here's what our clients say about our services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <Quote className="text-orange-600 mb-4" size={32} />
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="text-yellow-500 fill-current"
                      size={16}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-700 mb-4 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t pt-4">
                  <p className="text-sm font-bold text-blue-900">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-600">{testimonial.service}</p>
                  <p className="text-xs text-orange-600">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Recognitions & Certifications
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              Our commitment to excellence has been recognized by leading
              healthcare organizations
            </p>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recognitions.map((recognition, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-orange-50 p-4 rounded-lg"
              >
                <CheckCircle
                  className="text-green-600 flex-shrink-0"
                  size={20}
                />
                <span className="text-xs font-medium text-gray-700">
                  {recognition}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Become Our Client
            </h2>
            <p className="text-sm md:text-base mb-8">
              Join hundreds of satisfied families who trust us for their
              healthcare needs. Experience compassionate care with professional
              excellence.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+1234567890"
                className="bg-white text-orange-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition text-sm"
              >
                Call Now: +123 456 7890
              </a>
              <a
                href="mailto:[email protected]"
                className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition text-sm"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Clients;
