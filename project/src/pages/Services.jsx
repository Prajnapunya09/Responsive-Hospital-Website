import {
  Heart,
  Users,
  Activity,
  Baby,
  Stethoscope,
  Syringe,
  Pill,
  Home,
  Clock,
  Shield,
} from "lucide-react";

function Services() {
  const services = [
    {
      icon: Heart,
      title: "Home Nursing Care",
      description:
        "Professional nursing care delivered in the comfort of your home. Our skilled nurses provide medical monitoring, medication administration, wound care, and general health support.",
      features: [
        "24/7 nursing support",
        "Medication management",
        "Vital signs monitoring",
        "Wound care and dressing",
      ],
    },
    {
      icon: Users,
      title: "Elderly & Bedridden Patient Care",
      description:
        "Specialized care for elderly and bedridden patients with focus on comfort, dignity, and quality of life. Our compassionate caregivers provide comprehensive support.",
      features: [
        "Personal hygiene assistance",
        "Mobility support",
        "Nutritional care",
        "Companionship",
      ],
    },
    {
      icon: Activity,
      title: "Post-Operative Care",
      description:
        "Expert post-surgery care ensuring smooth recovery at home. Our team monitors your progress and provides necessary medical support during recovery period.",
      features: [
        "Surgical wound care",
        "Pain management",
        "Recovery monitoring",
        "Physiotherapy support",
      ],
    },
    {
      icon: Stethoscope,
      title: "Physiotherapy & Rehabilitation",
      description:
        "Comprehensive physiotherapy services to restore mobility and function. Our trained physiotherapists create personalized rehabilitation programs.",
      features: [
        "Exercise therapy",
        "Manual therapy",
        "Mobility training",
        "Pain relief techniques",
      ],
    },
    {
      icon: Baby,
      title: "Mother & Baby Care",
      description:
        "Specialized care for new mothers and newborns. Our experienced nurses provide support during the crucial postnatal period.",
      features: [
        "Newborn care",
        "Breastfeeding support",
        "Mother recovery care",
        "Baby health monitoring",
      ],
    },
    {
      icon: Home,
      title: "ICU & Critical Care at Home",
      description:
        "Advanced critical care services in the comfort of your home. We provide ICU-level monitoring and support with necessary medical equipment.",
      features: [
        "24/7 critical monitoring",
        "Ventilator support",
        "Medical equipment setup",
        "Emergency response",
      ],
    },
    {
      icon: Syringe,
      title: "Medical & Surgical Equipment Support",
      description:
        "Comprehensive support for using medical equipment at home. We provide, install, and train families on medical devices.",
      features: [
        "Equipment installation",
        "Training and education",
        "Maintenance support",
        "Emergency backup",
      ],
    },
    {
      icon: Pill,
      title: "Medication Administration",
      description:
        "Professional medication management ensuring proper dosage and timing. Our nurses maintain detailed medication records and monitor effects.",
      features: [
        "Medication reminders",
        "Injection services",
        "IV therapy",
        "Medication monitoring",
      ],
    },
  ];

  const additionalServices = [
    "Catheter care and management",
    "Tracheostomy care",
    "Feeding tube care",
    "Diabetes management",
    "Blood pressure monitoring",
    "Oxygen therapy",
    "Blood sample collection",
    "ECG monitoring",
  ];

  return (
    <div>
      <section className="relative overflow-hidden bg-blue-900 py-12 md:py-20">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-72 h-72 bg-orange-500/5 blur-[80px] rounded-full" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              {/* Accent Label */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-[2px] bg-orange-500"></div>
                <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-xs">
                  Professional Care
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-100">
                  Specialized
                </span>{" "}
                Services
              </h1>

              {/* Description with Glassmorphism Effect */}
              <div className="relative">
                <p className="text-base md:text-lg text-slate-300 leading-relaxed border-l-2 border-white/10 pl-6 md:pl-8">
                  Experience hospital-grade clinical excellence in the sanctity
                  of your home. Delivered by qualified professionals with
                  unwavering compassion and 24/7 medical supervision.
                </p>
              </div>
            </div>

            {/* Quick Stats or Badge (Optional) */}
            <div className="hidden lg:block">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-600/20 rounded-xl">
                    <Activity className="text-orange-500" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-xl leading-none">
                      24/7
                    </p>
                    <p className="text-slate-400 text-[10px] uppercase tracking-widest mt-1">
                      Vigilant Care
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <service.icon className="text-orange-600 mb-4" size={48} />
                <h3 className="text-xl md:text-2xl font-bold text-blue-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-700 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="border-t border-gray-300 pt-4">
                  <h4 className="text-xs font-semibold text-blue-800 mb-3">
                    Key Features:
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Shield
                          className="text-green-600 flex-shrink-0 mt-0.5"
                          size={14}
                        />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
              Additional Services
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {additionalServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition text-center"
                >
                  <Clock className="text-orange-600 mx-auto mb-2" size={24} />
                  <p className="text-xs font-medium text-gray-700">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-900 to-blue-800 text-white p-8 md:p-12 rounded-2xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              Need a Custom Care Plan?
            </h2>
            <p className="text-sm md:text-base mb-6">
              Every patient is unique. Contact us to discuss your specific
              healthcare needs and we'll create a personalized care plan for
              you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+1234567890"
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition text-sm"
              >
                Call: +123 456 7890
              </a>
              <a
                href="mailto:[email protected]"
                className="bg-white text-blue-900 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition text-sm"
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

export default Services;
