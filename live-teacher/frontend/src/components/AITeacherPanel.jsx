import React from 'react';
import { motion, AnimatePresence } from "framer-motion";

export default function AITeacherPanel({ explanation, isLoading, stepIndex }) {
  return (
    <div className="bg-white dark:bg-[#1e1b4b] rounded-xl border border-gray-200 dark:border-[#4338ca] overflow-hidden shadow-sm">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-[#4338ca]/30 flex items-center gap-2">
        <span className="text-xl">🤖</span>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-[#a5b4fc]/70">
          AI TEACHER
        </span>
      </div>

      <div className="p-4 min-h-[100px] flex items-center">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-indigo-500 dark:text-[#6366f1] text-sm italic"
            >
              <div className="flex gap-1">
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}>.</motion.span>
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}>.</motion.span>
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}>.</motion.span>
              </div>
              Analyzing execution...
            </motion.div>
          ) : (
            <motion.p
              key={stepIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-gray-700 dark:text-[#e0e7ff] text-sm leading-relaxed m-0"
            >
              {explanation || "Click Run to start learning!"}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
