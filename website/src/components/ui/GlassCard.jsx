import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", hover = true, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-2xl ${hover ? "card-hover" : ""} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
