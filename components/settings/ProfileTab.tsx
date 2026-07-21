"use client";

import { useState } from "react";
import { useRole } from "@/components/layout/RoleContext";
import { roles } from "@/lib/mockData";
import { CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function ProfileTab() {
  const { role, setRole } = useRole();
  const [name, setName] = useState("Ola Adekunle");
  const [email, setEmail] = useState("ola@canarypoint.com");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <p className="font-display text-[15px] font-bold text-ivory">Profile</p>
      <p className="mt-0.5 text-[12px] text-ivory/40">Your identity and role within Canary Point OS</p>

      <AnimatePresence>
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-center gap-2 rounded-lg bg-emerald/10 border border-emerald/25 px-3 py-2 text-[12px] text-emerald"
          >
            <CheckCircle2 size={13} />
            Identity profile saved successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-5 flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/10 font-display text-[24px] font-bold text-gold">
          CP
        </span>
        <div>
          <p className="text-[14px] font-medium text-ivory/90">{name}</p>
          <p className="text-[12px] text-ivory/45">{email}</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <label className="text-[10.5px] uppercase tracking-[0.08em] text-ivory/40">Display Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-[13px] text-ivory outline-none transition-colors duration-200 focus:border-gold/30"
          />
        </div>
        <div>
          <label className="text-[10.5px] uppercase tracking-[0.08em] text-ivory/40">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-[13px] text-ivory outline-none transition-colors duration-200 focus:border-gold/30"
          />
        </div>
        <div>
          <label className="text-[10.5px] uppercase tracking-[0.08em] text-ivory/40">Active Role</label>
          <p className="mt-1.5 text-[11.5px] text-ivory/35">
            Controls which widgets and data you see across Canary Point OS. Also switchable from the top bar.
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {roles.map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={clsx(
                  "rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors duration-200",
                  role === r ? "border-gold/40 bg-gold/10 text-gold" : "border-white/[0.08] text-ivory/50 hover:text-ivory/80"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleSave}
        className="mt-6 rounded-lg bg-gold-gradient px-4 py-2.5 text-[12.5px] font-semibold text-matte transition-shadow duration-200 hover:shadow-gold-glow"
      >
        Save Changes
      </button>
    </div>
  );
}
