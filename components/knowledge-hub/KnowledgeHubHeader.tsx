"use client";

import { motion } from "framer-motion";
import { company } from "@/lib/mockData";

export default function KnowledgeHubHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mb-6"
    >
      <p className="text-[12.5px] font-medium uppercase tracking-[0.12em] text-gold/70">{company.name}</p>
      <h1 className="mt-1.5 font-display text-[28px] font-bold tracking-tight text-ivory lg:text-[32px]">
        Knowledge Hub
      </h1>
      <p className="mt-1.5 text-[13.5px] text-ivory/45">
        Playbooks, policies, and product guides for the whole team.
      </p>
    </motion.div>
  );
}
