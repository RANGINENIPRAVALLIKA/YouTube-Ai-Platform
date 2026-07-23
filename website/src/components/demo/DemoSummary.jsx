import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader as Loader2, FileText, List, KeyRound, ChevronLeft as AlignLeft } from "lucide-react";

const summaryTypes = [
  { id: "short", label: "Short", icon: AlignLeft },
  { id: "detailed", label: "Detailed", icon: FileText },
  { id: "bullet", label: "Bullet Points", icon: List },
  { id: "key", label: "Key Takeaways", icon: KeyRound },
];

const summaries = {
  short:
    "This video explains how neural networks learn through backpropagation and gradient descent. Each neuron computes a weighted sum of inputs, applies a non-linear activation, and the network adjusts weights by minimizing loss via gradient descent.",
  detailed:
    "Neural networks learn by iteratively adjusting weights to minimize a loss function. The forward pass computes predictions by applying weighted sums and activation functions across layers. The backward pass (backpropagation) computes gradients of the loss with respect to each weight using the chain rule. Gradient descent then updates weights in the direction that reduces loss. The learning rate controls step size — too large causes overshooting, too small slows convergence. The video demonstrates this with a two-layer network example, showing how the network gradually improves its predictions over training iterations.",
  bullet: [
    "Neurons apply weighted sums followed by non-linear activation functions",
    "Backpropagation computes gradients efficiently by working backwards through layers",
    "Gradient descent updates weights to minimize the loss function",
    "Learning rate controls step size — balance is critical for convergence",
    "Over many iterations, the network reduces loss and improves predictions",
  ],
  key: [
    "Backpropagation is the core algorithm for training neural networks",
    "The chain rule enables efficient gradient computation across layers",
    "Learning rate is the most important hyperparameter to tune",
    "Non-linear activations are essential — without them, deep networks collapse to linear models",
  ],
};

export default function DemoSummary() {
  const [type, setType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const generate = (t) => {
    setType(t);
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(summaries[t]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-2xl">
      <h3 className="text-lg font-bold">AI Summary Generator</h3>
      <p className="mt-1 text-sm text-foreground/40">Choose a summary type — Gemini generates it from the transcript</p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {summaryTypes.map((s) => (
          <button
            key={s.id}
            onClick={() => generate(s.id)}
            className={`flex flex-col items-center gap-2 rounded-xl p-4 transition-all duration-200 ${
              type === s.id ? "glass border-primary/40 shadow-glow" : "glass-light hover:bg-surface-2/40"
            }`}
          >
            <s.icon className={`h-5 w-5 ${type === s.id ? "text-primary" : "text-foreground/50"}`} />
            <span className="text-xs font-medium">{s.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-5 flex items-center gap-3 rounded-xl glass-light p-4"
          >
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-sm text-foreground/50">Gemini is generating your summary...</span>
          </motion.div>
        )}

        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 glass-light rounded-xl p-5"
          >
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-sm font-semibold capitalize">{summaryTypes.find((s) => s.id === type)?.label} Summary</span>
            </div>
            {Array.isArray(result) ? (
              <ul className="space-y-2">
                {result.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/60">
                    <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm leading-relaxed text-foreground/60">{result}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
