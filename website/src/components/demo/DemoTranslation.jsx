import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Languages, Loader as Loader2, Check } from "lucide-react";

const languages = [
  { code: "hi", label: "Hindi", flag: "HI" },
  { code: "te", label: "Telugu", flag: "TE" },
  { code: "ta", label: "Tamil", flag: "TA" },
  { code: "bn", label: "Bengali", flag: "BN" },
  { code: "mr", label: "Marathi", flag: "MR" },
  { code: "gu", label: "Gujarati", flag: "GU" },
  { code: "kn", label: "Kannada", flag: "KN" },
  { code: "ml", label: "Malayalam", flag: "ML" },
  { code: "es", label: "Spanish", flag: "ES" },
];

const translations = {
  hi: "न्यूरल नेटवर्क डेटा से सीखते हैं। हर न्यूरॉन इनपुट का भारित योग करता है और एक गैर-रेखीय सक्रियण फलन लागू करता है। बैकप्रोपैगेशन ग्रेडिएंट की गणना करता है।",
  te: "న్యూరల్ నెట్‌వర్క్‌లు డేటా నుండి నేర్చుకుంటాయి. ప్రతి న్యూరాన్ ఇన్‌పుట్‌ల బరువైన మొత్తాన్ని తీసుకుంటుంది మరియు నాన్-లీనియర్ యాక్టివేషన్ ఫంక్షన్‌ను వర్తింపజేస్తుంది.",
  ta: "நியூரல் நெட்வொர்க்குகள் தரவிலிருந்து கற்றுக்கொள்கின்றன. ஒவ்வொரு நியூரானும் உள்ளீடுகளின் எடையுள்ள தொகையை எடுத்து ஒரு நேரிலி செயல்பாட்டைப் பயன்படுத்துகிறது.",
  bn: "নিউরাল নেটওয়ার্ক ডেটা থেকে শেখে। প্রতিটি নিউরন ইনপুটের ওজনযুক্ত যোগফল নেয় এবং একটি অ-রৈখিক অ্যাক্টিভেশন ফাংশন প্রয়োগ করে।",
  mr: "न्यूरल नेटवर्क डेटामधून शिकतात. प्रत्येक न्यूरॉन इनपुटची वजनगुणित बेरीज घेतो आणि एक अरेषीय ॲक्टिव्हेशन फंक्शन लागू करतो.",
  gu: "ન્યુરલ નેટવર્ક ડેટામાંથી શીખે છે. દરેક ન્યુરોન ઇનપુટનો વજનવાળો સરવાળો લે છે અને એક બિન-રેખીય સક્રિયકરણ કાર્ય લાગુ કરે છે.",
  kn: "ನ್ಯೂರಲ್ ನೆಟ್‌ವರ್ಕ್‌ಗಳು ಡೇಟಾದಿಂದ ಕಲಿಯುತ್ತವೆ. ಪ್ರತಿ ನ್ಯೂರಾನ್ ಇನ್‌ಪುಟ್‌ಗಳ ತೂಕದ ಮೊತ್ತವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.",
  ml: "ന്യൂറൽ നെറ്റ്‌വർക്കുകൾ ഡാറ്റയിൽ നിന്ന് പഠിക്കുന്നു. ഓരോ ന്യൂറോണും ഇൻപുട്ടുകളുടെ തൂക്കമുള്ള തുക എടുക്കുന്നു.",
  es: "Las redes neuronales aprenden de los datos. Cada neurona toma una suma ponderada de entradas y aplica una función de activación no lineal.",
};

const originalText =
  "Neural networks learn from data. Each neuron takes a weighted sum of inputs and applies a non-linear activation function. Backpropagation computes gradients efficiently.";

export default function DemoTranslation() {
  const [lang, setLang] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const translate = (l) => {
    setLang(l);
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(translations[l.code]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="max-w-2xl">
      <h3 className="text-lg font-bold">Multilingual Translation</h3>
      <p className="mt-1 text-sm text-foreground/40">Translate the transcript into 9 languages using Gemini AI</p>

      <div className="mt-4 glass-light rounded-xl p-4">
        <div className="mb-2 text-xs font-medium text-foreground/40">Original (English)</div>
        <p className="text-sm leading-relaxed text-foreground/60">{originalText}</p>
      </div>

      <div className="mt-4">
        <div className="mb-2 text-xs font-medium text-foreground/40">Select target language</div>
        <div className="flex flex-wrap gap-2">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => translate(l)}
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                lang?.code === l.code
                  ? "bg-gradient-accent text-white shadow-glow"
                  : "glass-light text-foreground/50 hover:text-foreground"
              }`}
            >
              <span className="opacity-60">{l.flag}</span>
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-3 glass-light rounded-xl p-4"
          >
            <Loader2 className="h-5 w-5 animate-spin text-accent" />
            <span className="text-sm text-foreground/50">Translating via Gemini...</span>
          </motion.div>
        )}

        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 glass-light rounded-xl p-4"
          >
            <div className="mb-2 flex items-center gap-2">
              <Check className="h-4 w-4 text-success" />
              <span className="text-xs font-medium text-foreground/40">
                Translated to {lang?.label}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">{result}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
