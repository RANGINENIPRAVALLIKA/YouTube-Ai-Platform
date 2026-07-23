import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader as Loader2, Bot, User } from "lucide-react";

const initialMessages = [
  {
    role: "assistant",
    text: "Hi! I'm your AI learning assistant. I've read the transcript of this video. Ask me anything about it!",
  },
];

const responses = [
  "Based on the transcript, backpropagation works by computing gradients of the loss with respect to each weight using the chain rule. It starts from the output layer and works backwards, which makes it efficient because intermediate results are reused.",
  "The learning rate controls how large each weight update is during gradient descent. Too large and the model may overshoot the optimal solution; too small and training takes a very long time. Finding the right balance is one of the most important hyperparameter tuning tasks.",
  "Non-linear activation functions are essential because without them, no matter how many layers you stack, the network would only be able to learn linear relationships. The non-linearity is what gives neural networks their power to model complex patterns.",
  "Gradient descent updates weights in the direction that reduces the loss. It uses the gradients computed by backpropagation. Over many iterations, this gradually moves the network toward a state where predictions are accurate.",
];

export default function DemoChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [responseIdx, setResponseIdx] = useState(0);

  const send = () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", text: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const reply = responses[responseIdx % responses.length];
      setMessages((m) => [...m, { role: "assistant", text: reply }]);
      setResponseIdx((i) => i + 1);
      setLoading(false);
    }, 1400);
  };

  const suggestions = [
    "What is backpropagation?",
    "Why is the learning rate important?",
    "Why do we need non-linear activations?",
  ];

  return (
    <div className="flex flex-col" style={{ height: "420px" }}>
      <div className="mb-3">
        <h3 className="text-lg font-bold">AI Chat — Ask about the video</h3>
        <p className="text-sm text-foreground/40">Context-aware responses grounded in the transcript</p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-2">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${
                msg.role === "user" ? "bg-primary/15" : "bg-gradient-accent"
              }`}
            >
              {msg.role === "user" ? (
                <User className="h-4 w-4 text-primary" />
              ) : (
                <Bot className="h-4 w-4 text-white" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user" ? "bg-primary/10 text-foreground" : "glass-light text-foreground/70"
              }`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-accent">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="glass-light flex items-center gap-1.5 rounded-2xl px-4 py-3">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="h-2 w-2 rounded-full bg-primary"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {messages.length <= 1 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="rounded-full glass-light px-3 py-1.5 text-xs text-foreground/50 transition-colors hover:text-primary"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask a question about the video..."
          className="flex-1 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition-all duration-300 placeholder:text-foreground/30 focus:border-primary/60 focus:ring-4 focus:ring-primary/15"
        />
        <button onClick={send} disabled={loading || !input.trim()} className="btn-primary">
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
