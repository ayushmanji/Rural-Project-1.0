import { useState } from "react";
import leaderImg from "./assets/leader.jpg";

function App() {
  const [language, setLanguage] = useState("hi");

  const text = {
    hi: {
      brand: "सूर्यपुरा",
      portal: "सूर्यपुरा ग्राम विकास पोर्टल",
      subtitle:
        "शिक्षा, किसान, सड़क, पंचायत और डिजिटल पहचान के माध्यम से गांव को नई दिशा और उज्ज्वल भविष्य की ओर ले जाना।",
      development: "विकास कार्य देखें",
      contact: "संपर्क करें",
      features: "विकास के प्रमुख क्षेत्र",
      ambassador: "विकास दूत",
      ambassadorDesc:
        "एक दूरदर्शी ग्रामीण नेतृत्व जो किसानों, शिक्षा, डिजिटल सेवाओं और आधारभूत विकास के माध्यम से सूर्यपुरा को आत्मनिर्भर गांव बनाने की दिशा में कार्य कर रहा है।",
      updates: "नवीनतम विकास कार्य",
      contactTitle: "संपर्क करें",
      families: "परिवार",
      farmers: "किसान",
      schools: "विद्यालय",
      roads: "नई सड़कें",
    },

    en: {
      brand: "Suryapura",
      portal: "Suryapura Rural Development Portal",
      subtitle:
        "Empowering villages through education, agriculture, infrastructure, governance and digital identity.",
      development: "View Development Works",
      contact: "Contact Us",
      features: "Key Development Areas",
      ambassador: "Development Ambassador",
      ambassadorDesc:
        "A visionary rural leader working towards transforming Suryapura into a self-reliant village through education, agriculture, digital services and infrastructure development.",
      updates: "Latest Development Updates",
      contactTitle: "Contact Us",
      families: "Families",
      farmers: "Farmers",
      schools: "Schools",
      roads: "New Roads",
    },
  };

  const features =
    language === "hi"
      ? [
        {
          title: "🎓 शिक्षा",
          desc: "स्मार्ट क्लास, डिजिटल लर्निंग और बेहतर शिक्षा सुविधाएं",
        },
        {
          title: "🌾 किसान",
          desc: "आधुनिक कृषि, प्रशिक्षण और सरकारी योजनाओं की जानकारी",
        },
        {
          title: "🛣️ सड़क",
          desc: "बेहतर कनेक्टिविटी और मजबूत आधारभूत संरचना",
        },
        {
          title: "🏛️ पंचायत",
          desc: "पारदर्शी प्रशासन और डिजिटल सेवाएं",
        },
      ]
      : [
        {
          title: "🎓 Education",
          desc: "Smart classrooms and digital learning facilities",
        },
        {
          title: "🌾 Farmers",
          desc: "Modern agriculture, training and government schemes",
        },
        {
          title: "🛣️ Infrastructure",
          desc: "Better connectivity and stronger infrastructure",
        },
        {
          title: "🏛️ Panchayat",
          desc: "Transparent governance and digital services",
        },
      ];

  const updates =
    language === "hi"
      ? [
        "नई सड़क परियोजना सफलतापूर्वक पूर्ण",
        "गांव में स्मार्ट क्लासरूम की शुरुआत",
        "किसान प्रशिक्षण एवं जागरूकता शिविर",
      ]
      : [
        "New Road Development Project Completed",
        "Smart Classroom Initiative Launched",
        "Farmer Training & Awareness Camp",
      ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-xl md:text-2xl font-bold text-green-700">
            {text[language].brand}
          </h1>

          <div className="hidden md:flex items-center gap-6">
            <a href="#home" className="hover:text-green-700 transition">
              {language === "hi" ? "होम" : "Home"}
            </a>

            <a href="#development" className="hover:text-green-700 transition">
              {language === "hi" ? "विकास" : "Development"}
            </a>

            <a href="#updates" className="hover:text-green-700 transition">
              {language === "hi" ? "अपडेट्स" : "Updates"}
            </a>

            <a href="#contact" className="hover:text-green-700 transition">
              {language === "hi" ? "संपर्क" : "Contact"}
            </a>

            <button
              onClick={() =>
                setLanguage(language === "hi" ? "en" : "hi")
              }
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2"
            >
              🌐 {language === "hi" ? "English" : "हिन्दी"}
            </button>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-green-700 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {text[language].portal}
              </h1>

              <p className="mt-6 text-lg md:text-xl">
                {text[language].subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
                  {text[language].development}
                </button>

                <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-green-700 transition">
                  {text[language].contact}
                </button>
              </div>
            </div>

            <div>
              <img
                src={leaderImg}
                alt="Village Development"
                className="rounded-2xl shadow-2xl w-full h-[450px] object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Development Ambassador */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>
              <img
                src={leaderImg}
                alt="Development Ambassador"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>

            <div>

              <span className="text-green-700 font-semibold uppercase">
                {language === "hi"
                  ? "ग्राम विकास नेतृत्व"
                  : "Village Development Leadership"}
              </span>

              <h2 className="text-4xl font-bold mt-3 mb-4">
                {language === "hi"
                  ? "विकास दूत का संदेश"
                  : "Message from the Development Ambassador"}
              </h2>

              <p className="text-gray-700 leading-relaxed text-lg">
                {language === "hi"
                  ? "सूर्यपुरा का उद्देश्य केवल विकास करना नहीं है, बल्कि प्रत्येक नागरिक को शिक्षा, कृषि, डिजिटल सेवाओं और बेहतर आधारभूत सुविधाओं से जोड़ना है। हमारा लक्ष्य एक ऐसा आत्मनिर्भर गांव बनाना है जहां हर परिवार को अवसर, सम्मान और प्रगति का समान अधिकार मिले।"
                  : "Our goal is not only development, but also ensuring that every citizen benefits from education, agriculture, digital services and modern infrastructure. We aim to build a self-reliant village where every family has equal opportunities for growth and prosperity."}
              </p>

              <div className="mt-6 border-l-4 border-green-600 pl-4 italic text-gray-600">
                {language === "hi"
                  ? '"शिक्षित गांव, समृद्ध किसान और डिजिटल सेवाओं से सशक्त समाज ही हमारे विकास का आधार है।"'
                  : '"An educated village, prosperous farmers and accessible digital services are the foundation of sustainable development."'}
              </div>

              <div className="mt-8">

                <h4 className="font-bold text-xl text-green-700">
                  {language === "hi"
                    ? "श्री अरविंद सिंह"
                    : "Mr. Arvind Singh"}
                </h4>

                <p className="text-gray-600">
                  {language === "hi"
                    ? "ग्राम विकास दूत"
                    : "Village Development Ambassador"}
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>
      {/* Village Profile */}
      <section className="bg-[#F4F8F4] py-20">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            {language === "hi"
              ? "ग्राम प्रोफाइल"
              : "Village Profile"}
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-3xl font-bold text-green-700">
                1200+
        </h3>
              <p>{text[language].families}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-3xl font-bold text-green-700">
                850+
        </h3>
              <p>{text[language].farmers}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-3xl font-bold text-green-700">
                12
        </h3>
              <p>{text[language].schools}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-3xl font-bold text-green-700">
                25 KM
        </h3>
              <p>{text[language].roads}</p>
            </div>

          </div>
        </div>
      </section>
      {/* Features */}
      <section id="development" className="py-20">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            {text[language].features}
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Notice Board */}
      <section
        id="updates"
        className="py-20 bg-[#FAFAFA]"
      >
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            📢 {language === "hi"
              ? "ग्राम सूचना बोर्ड"
              : "Village Notice Board"}
          </h2>

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <div className="border-l-4 border-green-600 pl-4 mb-6">
              <h3 className="font-bold text-green-700">
                {language === "hi"
                  ? "15 जून 2026"
                  : "15 June 2026"}
              </h3>

              <p>
                {language === "hi"
                  ? "किसान जागरूकता शिविर आयोजित किया जाएगा।"
                  : "Farmer awareness camp will be organized."}
              </p>
            </div>

            <div className="border-l-4 border-green-600 pl-4 mb-6">
              <h3 className="font-bold text-green-700">
                {language === "hi"
                  ? "20 जून 2026"
                  : "20 June 2026"}
              </h3>

              <p>
                {language === "hi"
                  ? "ग्राम सभा बैठक पंचायत भवन में।"
                  : "Village council meeting at Panchayat Hall."}
              </p>
            </div>

            <div className="border-l-4 border-green-600 pl-4">
              <h3 className="font-bold text-green-700">
                {language === "hi"
                  ? "25 जून 2026"
                  : "25 June 2026"}
              </h3>

              <p>
                {language === "hi"
                  ? "नई सड़क परियोजना का निरीक्षण।"
                  : "Inspection of new road development project."}
              </p>
            </div>

          </div>

        </div>
      </section>
      {/* Contact */}
      <section id="contact" className="bg-green-700 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold mb-4">
            {text[language].contactTitle}
          </h2>

          <p>📍 Suryapura Gram Panchayat</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@suryapura.in</p>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <h3 className="text-xl font-bold mb-2">
          {text[language].portal}
        </h3>

        <p className="text-gray-400">
          {language === "hi"
            ? "डिजिटल गांव • विकसित भारत"
            : "Digital Village • Developed India"}
        </p>

        <p className="text-sm text-gray-500 mt-4">
          © 2026 Suryapura Rural Development Portal
        </p>
      </footer>
    </div>
  );
}

export default App;