"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { documents as initialDocuments } from "@/lib/mockData";
import { DocumentItem } from "@/lib/types";
import DocumentsHeader from "./DocumentsHeader";
import UploadDropzone from "./UploadDropzone";
import DocumentList from "./DocumentList";
import DocumentViewerHeader from "./DocumentViewerHeader";
import DocumentTabs, { DocumentTabId } from "./DocumentTabs";
import SummaryTab from "./SummaryTab";
import ExtractedDataTab from "./ExtractedDataTab";
import AskTab from "./AskTab";

const newUploadTemplate: Omit<DocumentItem, "id" | "status"> = {
  name: "Sterling & Ives — Onboarding Services Agreement.pdf",
  fileType: "pdf",
  category: "Contract",
  subsidiary: "Nova Insurance",
  uploadedBy: "Elena Cho",
  date: "Jul 21, 2026",
  size: "1.3 MB",
  pages: 11,
  aiSummary:
    "New SMB onboarding services agreement for Sterling & Ives Underwriters. Covers initial platform setup, a 30-day implementation window, and standard SMB support terms with no custom SLA provisions.",
  extractedFields: [
    { label: "Client", value: "Sterling & Ives Underwriters" },
    { label: "Contract Value", value: "$420K ARR" },
    { label: "Implementation Window", value: "30 days" },
    { label: "Support Tier", value: "Standard SMB" },
  ],
  suggestedQuestions: ["What's the contract value?", "How long is implementation?", "What support tier applies?"],
};

export default function DocumentsWorkspace() {
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [selectedId, setSelectedId] = useState(initialDocuments[0].id);
  const [activeTab, setActiveTab] = useState<DocumentTabId>("summary");
  const [uploading, setUploading] = useState(false);

  const doc = documents.find((d) => d.id === selectedId) ?? documents[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setActiveTab("summary");
  };

  const handleSimulateUpload = () => {
    if (uploading) return;
    setUploading(true);

    const id = `doc-upload-${Date.now()}`;
    const processingDoc: DocumentItem = { ...newUploadTemplate, id, status: "processing", aiSummary: "", extractedFields: [], suggestedQuestions: [] };
    setDocuments((prev) => [processingDoc, ...prev]);
    setSelectedId(id);
    setActiveTab("summary");

    window.setTimeout(() => {
      setDocuments((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: "processed", ...newUploadTemplate, id } : d))
      );
      setUploading(false);
    }, 2200);
  };

  return (
    <div>
      <DocumentsHeader />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_1fr]">
        <div className="flex flex-col gap-4 lg:h-[calc(100vh-160px)] lg:min-h-[560px]">
          <UploadDropzone onSimulateUpload={handleSimulateUpload} uploading={uploading} />
          <div className="flex-1 overflow-hidden">
            <DocumentList documents={documents} selectedId={selectedId} onSelect={handleSelect} />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <DocumentViewerHeader doc={doc} />

          <div className="flex-1 overflow-hidden rounded-2xl border border-white/[0.07] bg-charcoal/40 shadow-glass">
            <DocumentTabs
              active={activeTab}
              onChange={setActiveTab}
              extractedCount={doc.extractedFields.length}
              disabled={doc.status === "processing"}
            />
            <div className="min-h-[320px] px-5 py-4 lg:px-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${doc.id}-${activeTab}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "summary" && <SummaryTab doc={doc} />}
                  {activeTab === "extracted" && <ExtractedDataTab doc={doc} />}
                  {activeTab === "ask" && <AskTab key={doc.id} doc={doc} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
