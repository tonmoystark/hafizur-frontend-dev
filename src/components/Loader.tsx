import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="fixed inset-0 bg-[#12110f] flex items-center justify-center z-50 px-6"
    >
      <div className="w-full max-w-xs flex flex-col items-start gap-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#e29443]"
          />
          <span className="font-heading text-lg font-medium tracking-[-0.01em] text-[#efe9de]">
            Hafizur Rahman
          </span>
        </motion.div>

        <div className="w-full h-px bg-[#efe9de]/10 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="h-full w-full bg-[#e29443] origin-left"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
          className="font-mono-meta text-xs text-[#8a847a]"
        >
          Frontend developer
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Loader;
