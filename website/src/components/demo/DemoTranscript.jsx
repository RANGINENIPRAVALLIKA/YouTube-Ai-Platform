import { motion } from "framer-motion";
import { Clock, Download } from "lucide-react";

const segments = [
  { time: "00:00", text: "So today we're going to talk about how neural networks actually learn from data." },
  { time: "00:23", text: "The key idea is that every neuron applies a weighted sum of its inputs, followed by a non-linear activation function." },
  { time: "01:15", text: "Backpropagation is the algorithm that lets us compute gradients efficiently by working backwards through the network." },
  { time: "02:40", text: "Gradient descent then uses those gradients to update the weights, gradually reducing the loss over many iterations." },
  { time: "03:52", text: "Let's look at a concrete example with a simple two-layer network to see this in action." },
  { time: "05:18", text: "The learning rate controls how big each step is — too large and we overshoot, too small and it takes forever." },
];

export default function DemoTranscript() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold">Transcript — Neural Networks Explained</h3>
          <p className="text-sm text-foreground/40">Auto-extracted from YouTube captions · 6 segments</p>
        </div>
        <button className="btn-ghost text-xs">
          <Download className="h-3.5 w-3.5" />
          Download
        </button>
      </div>

      <div className="max-h-80 space-y-1 overflow-y-auto pr-2">
        {segments.map((seg, i) => (
          <motion.div
            key={seg.time}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-2/40 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
              <Clock className="h-3 w-3" />
              {seg.time}
            </div>
            <p className="flex-1 text-sm text-foreground/60 leading-relaxed">{seg.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
