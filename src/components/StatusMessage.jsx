import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export default function StatusMessage({ status, urn, onDismiss }) {
  if (!status) return null;

  const isSuccess = status === "success";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.95 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`relative mt-6 rounded-2xl px-5 py-4 shadow-sm border ${
          isSuccess
            ? "bg-emerald-50/80 border-emerald-200/60 text-emerald-800"
            : "bg-rose-50/80 border-rose-200/60 text-rose-800"
        }`}
      >
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-black/5 transition-colors"
        >
          <X className="w-3.5 h-3.5 opacity-40" />
        </button>
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 p-1.5 rounded-full ${isSuccess ? "bg-emerald-100" : "bg-rose-100"}`}>
            {isSuccess ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600" />
            )}
          </div>
          <div>
            <p className="font-medium text-sm">
              {isSuccess ? "Successfully posted!" : "Oops! Something went wrong."}
            </p>
            <p className="text-xs mt-1 opacity-70">
              {isSuccess && urn
                ? `Post ID: ${urn.split(":").pop()}`
                : !isSuccess
                ? "Please try again."
                : ""}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}