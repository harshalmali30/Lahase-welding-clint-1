import { createContext, useContext, useEffect, useMemo, useState } from "react";

const languageContext = createContext(null);
const languageStorageKey = "lahase-welding-language";

const marathiTranslations = {
  "Lahase Welding & Fabrication — considered metalwork, built to last.": "लाहसे वेल्डिंग अँड फॅब्रिकेशन — विचारपूर्वक केलेले, टिकाऊ धातुकाम.",
  "Lahase Welding & Fabrication": "लहासे वेल्डिंग अँड फॅब्रिकेशन",
  "Thoughtful metalwork. Made with care. Built to stand the test of time.": "विचारपूर्वक धातुकाम. काळजीपूर्वक तयार केलेले. काळाच्या कसोटीवर टिकणारे.",
  "Explore": "विभाग",
  "About us": "आमच्याबद्दल",
  "Our services": "आमच्या सेवा",
  "Selected work": "निवडक कामे",
  "Contact": "संपर्क",
  "Get in touch": "संपर्क साधा",
  "Serving your area": "आपल्या परिसरात सेवा",
  "View location on Google Maps": "Google Maps वर आमचे ठिकाण पहा",
  "Crafted with precision.": "अचूकतेने घडवलेले.",
  "Main navigation": "मुख्य नेव्हिगेशन",
  "Menu": "मेनू",
  "Close": "बंद करा",
  "Open navigation menu": "नेव्हिगेशन मेनू उघडा",
  "Close navigation menu": "नेव्हिगेशन मेनू बंद करा",
  "Select language": "भाषा निवडा",
  "Call": "कॉल करा",
  "WhatsApp": "व्हॉट्सॲप",
  "Choose a number": "क्रमांक निवडा",
  "Choose a WhatsApp number": "व्हॉट्सॲपसाठी क्रमांक निवडा",
  "Home": "मुख्यपृष्ठ",
  "About": "आमच्याबद्दल",
  "Services": "सेवा",
  "Projects": "प्रकल्प",
  "Explore service": "सेवा पाहा",
  "Welding & fabrication": "वेल्डिंग आणि फॅब्रिकेशन",
  "Made with purpose.": "उद्देशपूर्ण निर्मिती.",
  "Built to last.": "दीर्घकाळ टिकणारे.",
  "Thoughtful metalwork for the spaces, structures, and ideas that matter.": "महत्त्वाच्या जागा, रचना आणि कल्पनांसाठी विचारपूर्वक केलेले धातुकाम.",
  "Start a project": "प्रकल्प सुरू करा",
  "Explore our work": "आमचे काम पाहा",
  "Skilled hands. Solid work.": "कुशल हात. मजबूत काम.",
  "Scroll to discover": "पुढे पाहण्यासाठी स्क्रोल करा",
  "The Lahase approach": "लहासेची कार्यपद्धती",
  "Good work is built": "उत्तम काम घडते",
  "into every detail.": "प्रत्येक बारकाव्यातून.",
  "From a first sketch to the final weld, we bring care, precision, and practical thinking to every job. The result is metalwork that looks considered and works hard for years to come.": "पहिल्या रेखाटनापासून अंतिम वेल्डिंगपर्यंत, प्रत्येक कामात आम्ही काळजी, अचूकता आणि व्यावहारिक विचार जपतो. त्यामुळे धातुकाम देखणे, उपयुक्त आणि अनेक वर्षे टिकणारे होते.",
  "Get to know us": "आमच्याबद्दल जाणून घ्या",
  "Built around your brief": "तुमच्या गरजेनुसार तयार केलेले",
  "Made with attention to detail": "प्रत्येक बारकाव्याकडे लक्ष देऊन बनवलेले",
  "Quality materials, honest craft": "दर्जेदार साहित्य, प्रामाणिक कारागिरी",
  "What we do": "आम्ही काय करतो",
  "Made for the real world.": "वास्तविक गरजांसाठी बनवलेले.",
  "From durable structural work to one-of-a-kind details, we make metal work for you.": "टिकाऊ संरचनात्मक कामापासून खास तपशीलांपर्यंत, तुमच्यासाठी उपयुक्त धातुकाम आम्ही तयार करतो.",
  "All services": "सर्व सेवा",
  "A few things we've made": "आम्ही तयार केलेल्या काही गोष्टी",
  "Work with a lasting impression.": "दीर्घकाळ लक्षात राहणारे काम.",
  "View selected work": "निवडक कामे पाहा",
  "Have a project in mind?": "एखादा प्रकल्प मनात आहे?",
  "Let's make something solid.": "चला, काहीतरी मजबूत घडवूया.",
  "Talk to our team": "आमच्या टीमशी बोला",
  "About Lahase": "लहासेबद्दल",
  "Good work starts": "उत्तम कामाची सुरुवात होते",
  "with good people.": "चांगल्या माणसांपासून.",
  "We bring a hands-on approach and a respect for the craft to every piece of metalwork we take on.": "आम्ही घेतलेल्या प्रत्येक धातुकामात स्वतः लक्ष घालतो आणि कारागिरीचा आदर राखतो.",
  "Our point of view": "आमचा दृष्टिकोन",
  "Make it right. Make it last.": "योग्य बनवा. टिकाऊ बनवा.",
  "Lahase Welding & Fabrication is built on a straightforward belief: the details matter. A clean finish, a careful fit, a clear conversation — each is part of doing the job properly.": "लहासे वेल्डिंग अँड फॅब्रिकेशनचा साधा विश्वास आहे: बारकावे महत्त्वाचे असतात. स्वच्छ फिनिश, अचूक जुळवणी आणि स्पष्ट संवाद—काम योग्यरीत्या करण्यासाठी या प्रत्येक गोष्टी आवश्यक आहेत.",
  "Clear communication from the start": "सुरुवातीपासून स्पष्ट संवाद",
  "Practical solutions, thoughtfully made": "विचारपूर्वक तयार केलेले व्यावहारिक उपाय",
  "Pride in every cut, joint, and finish": "प्रत्येक कट, जोड आणि फिनिशमध्ये अभिमान",
  "Illustrated metal fabrication workshop": "धातू फॅब्रिकेशन कार्यशाळेचे चित्र",
  "Tell us about your project": "तुमच्या प्रकल्पाबद्दल सांगा",
  "Metalwork for": "धातुकाम",
  "what comes next.": "पुढील गरजांसाठी.",
  "Custom fabrication and welding with a focus on purpose, precision, and lasting quality.": "उपयुक्तता, अचूकता आणि टिकाऊ गुणवत्तेवर भर देऊन केलेले कस्टम फॅब्रिकेशन आणि वेल्डिंग.",
  "What we make": "आम्ही काय बनवतो",
  "Considered from the ground up.": "सुरुवातीपासून विचारपूर्वक.",
  "Every project is different. We work with you to understand the need and find the right way to build it.": "प्रत्येक प्रकल्प वेगळा असतो. गरज समजून घेऊन योग्य पद्धतीने निर्मिती करण्यासाठी आम्ही तुमच्यासोबत काम करतो.",
  "Your idea, our craft": "तुमची कल्पना, आमची कारागिरी",
  "Not sure where to start?": "कुठून सुरुवात करावी हे ठरत नाही?",
  "Let's talk it through": "चला, याबद्दल बोलूया",
  "Craft you can": "अनुभवता येईल अशी",
  "see and feel.": "कारागिरी.",
  "A small look at the kind of considered, hardworking metalwork we love to make.": "आम्हाला आवडणाऱ्या विचारपूर्वक आणि टिकाऊ धातुकामाची ही एक छोटीशी झलक.",
  "Project gallery": "प्रकल्प संग्रह",
  "A few recent ideas, made real.": "अलीकडील काही कल्पनांना प्रत्यक्ष रूप.",
  "Browse our fabricated workstations, shelving, cabinets, gates, and structural steel projects.": "आमच्या तयार केलेल्या वर्कस्टेशन्स, शेल्फिंग, कपाटे, गेट्स आणि संरचनात्मक स्टील प्रकल्प पाहा.",
  "Let's talk about": "चला, बोलूया",
  "what you're making.": "तुम्ही काय तयार करत आहात याबद्दल.",
  "Call or message us directly to talk about your project.": "तुमच्या प्रकल्पाबद्दल बोलण्यासाठी आम्हाला थेट कॉल किंवा संदेश करा.",
  "A good conversation is a good start.": "चांगल्या संवादातून चांगली सुरुवात होते.",
  "Call or message us directly. We would be happy to discuss your project.": "आम्हाला थेट कॉल किंवा संदेश करा. तुमच्या प्रकल्पाबद्दल चर्चा करताना आम्हाला आनंद होईल.",
  "Call us": "आम्हाला कॉल करा",
  "Service area": "सेवेचा परिसर",
  "404 — Page not found": "४०४ — पृष्ठ सापडले नाही",
  "Looks like this piece": "बहुधा हा भाग",
  "isn't in place.": "योग्य जागी नाही.",
  "The page you were looking for may have moved or doesn't exist.": "तुम्ही शोधत असलेले पृष्ठ हलवले गेले असावे किंवा अस्तित्वात नसावे.",
  "Back to homepage": "मुख्यपृष्ठावर परत जा",
  "Need a hand? Get in touch.": "मदत हवी आहे? संपर्क साधा.",
  "Custom fabrication": "कस्टम फॅब्रिकेशन",
  "Made-to-measure metalwork designed around your space, brief, and the way you need it to work.": "तुमची जागा, गरज आणि उपयोग लक्षात घेऊन मापानुसार तयार केलेले धातुकाम.",
  "Structural welding": "संरचनात्मक वेल्डिंग",
  "Dependable welded assemblies and structural details, carefully prepared and finished.": "काळजीपूर्वक तयार केलेले आणि फिनिश केलेले विश्वासार्ह वेल्डेड असेंब्ली व संरचनात्मक भाग.",
  "Gates & railings": "गेट्स आणि रेलिंग",
  "Secure, enduring entrances and railings with a considered balance of form and function.": "रूप आणि उपयोग यांचा विचारपूर्वक समतोल राखणारे सुरक्षित व टिकाऊ प्रवेशद्वार आणि रेलिंग.",
  "Repairs & maintenance": "दुरुस्ती आणि देखभाल",
  "Practical repair work that gives hardworking metal components a longer, more useful life.": "धातूच्या घटकांचे आयुष्य वाढवणारी आणि त्यांना अधिक उपयुक्त बनवणारी व्यावहारिक दुरुस्ती.",
  "Bespoke metalwork": "विशेष धातुकाम",
  "One-off features, furniture, and details shaped with care from your idea to the finished piece.": "तुमच्या कल्पनेपासून अंतिम वस्तूपर्यंत काळजीपूर्वक घडवलेली खास वैशिष्ट्ये, फर्निचर आणि तपशील.",
  "Workshop entry gate": "वर्कशॉपचे प्रवेशद्वार",
  "Residential": "निवासी",
  "Illustrated steel entry gate with orange crossbars": "केशरी आडव्या पट्ट्यांसह स्टीलच्या प्रवेशद्वाराचे चित्र",
  "Floating steel staircase": "फ्लोटिंग स्टील जिना",
  "Commercial": "व्यावसायिक",
  "Illustrated modern steel staircase with orange stringer": "केशरी स्ट्रिंगरसह आधुनिक स्टील जिन्याचे चित्र",
  "Courtyard canopy": "अंगणावरील छत",
  "Illustrated metal canopy frame against a dusky sky": "संधिप्रकाशातील धातूच्या छताच्या सांगाड्याचे चित्र",
  "All": "सर्व",
  "Filter projects": "प्रकल्प फिल्टर करा",
  "Close project preview": "प्रकल्प पूर्वावलोकन बंद करा",
  "View": "पाहा",
  "Switch to light theme": "पांढरी थीम निवडा",
  "Switch to dark theme": "काळी थीम निवडा",
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => (
    window.localStorage.getItem(languageStorageKey) === "mr" ? "mr" : "en"
  ));

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: (text) => {
      if (language === "en") return text;
      return marathiTranslations[text] ?? text;
    },
  }), [language]);

  useEffect(() => {
    window.localStorage.setItem(languageStorageKey, language);
    document.documentElement.lang = language;
    document.title = language === "mr"
      ? "लहासे वेल्डिंग अँड फॅब्रिकेशन"
      : "Lahase Welding & Fabrication";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = language === "mr"
        ? marathiTranslations["Lahase Welding & Fabrication — considered metalwork, built to last."]
        : "Lahase Welding & Fabrication — considered metalwork, built to last.";
    }
  }, [language]);

  return <languageContext.Provider value={value}>{children}</languageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(languageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
