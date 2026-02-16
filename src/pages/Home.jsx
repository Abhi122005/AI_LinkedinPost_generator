import { useState } from "react";
import { motion } from "framer-motion";
import { Link2, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PulsingDots from "@/components/PulsingDots";
import StatusMessage from "@/components/StatusMessage";

const WEBHOOK_URL =
  "https://workflow.ccbp.in/webhook-test/ddd7b140-360d-4b22-b0ff-4559f59ea2a1";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null
  const [urn, setUrn] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim() || loading) return;

    setStatus(null);
    setLoading(true);

    // Minimum 2-second loading animation
    const minDelay = new Promise((r) => setTimeout(r, 2000));

    const apiCall = fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: url.trim() }),
    });

    const [, response] = await Promise.all([minDelay, apiCall]);

    if (!response.ok) {
      setStatus("error");
      setLoading(false);
      return;
    }

    const data = await response.json();
    setUrn(data.urn || "");
    setStatus("success");
    setUrl("");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf8ff] via-[#f5f0ff] to-[#fef5f8] flex items-center justify-center px-4 py-12">
      {/* Decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-violet-200/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-pink-200/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-100/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-[0_8px_40px_-12px_rgba(120,100,180,0.12)] border border-white/80 p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 14 }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-pink-100 mb-5 shadow-sm"
            >
              <Sparkles className="w-6 h-6 text-violet-500" />
            </motion.div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-800">
              Share to Social
            </h1>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Paste a URL and publish it instantly to your social media.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <Input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Provide the URL here…"
                required
                disabled={loading}
                className="h-12 pl-11 pr-4 rounded-xl border-slate-200/80 bg-slate-50/50 text-sm placeholder:text-slate-300 focus-visible:ring-violet-300 focus-visible:border-violet-300 transition-all duration-200 disabled:opacity-50"
              />
            </div>

            <Button
              type="submit"
              disabled={loading || !url.trim()}
              className="w-full h-12 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white font-medium text-sm shadow-lg shadow-violet-200/40 transition-all duration-300 disabled:opacity-40 disabled:shadow-none"
            >
              {loading ? (
                <div className="flex items-center gap-2.5">
                  <span>Posting</span>
                  <PulsingDots />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>Create Post</span>
                </div>
              )}
            </Button>
          </form>

          {/* Status */}
          <StatusMessage
            status={status}
            urn={urn}
            onDismiss={() => setStatus(null)}
          />
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-300 mt-6">
          Powered by your workflow automation
        </p>
      </motion.div>
    </div>
  );
}