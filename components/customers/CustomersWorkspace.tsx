"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  customers,
  customerTimeline,
  customerNotes,
  customerTasks,
  customerMeetings,
  customerFiles,
} from "@/lib/mockData";
import CustomersHeader from "./CustomersHeader";
import CustomerList from "./CustomerList";
import CustomerProfileHeader from "./CustomerProfileHeader";
import CustomerTabs, { CustomerTabId } from "./CustomerTabs";
import TimelineTab from "./TimelineTab";
import NotesTab from "./NotesTab";
import TasksTab from "./TasksTab";
import MeetingsTab from "./MeetingsTab";
import FilesTab from "./FilesTab";

export default function CustomersWorkspace() {
  const [selectedId, setSelectedId] = useState(customers[0].id);
  const [activeTab, setActiveTab] = useState<CustomerTabId>("timeline");

  const customer = customers.find((c) => c.id === selectedId) ?? customers[0];

  const events = customerTimeline.filter((e) => e.customerId === selectedId);
  const notes = customerNotes.filter((n) => n.customerId === selectedId);
  const tasks = customerTasks.filter((t) => t.customerId === selectedId);
  const meetings = customerMeetings.filter((m) => m.customerId === selectedId);
  const files = customerFiles.filter((f) => f.customerId === selectedId);

  const counts: Record<CustomerTabId, number> = {
    timeline: events.length,
    notes: notes.length,
    tasks: tasks.length,
    meetings: meetings.length,
    files: files.length,
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setActiveTab("timeline");
  };

  return (
    <div>
      <CustomersHeader />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[300px_1fr] xl:grid-cols-[320px_1fr]">
        <CustomerList selectedId={selectedId} onSelect={handleSelect} />

        <div className="flex flex-col gap-5">
          <CustomerProfileHeader customer={customer} />

          <div className="flex-1 overflow-hidden rounded-2xl border border-white/[0.07] bg-charcoal/40 shadow-glass">
            <CustomerTabs active={activeTab} onChange={setActiveTab} counts={counts} />
            <div className="max-h-[calc(100vh-460px)] min-h-[280px] overflow-y-auto px-5 py-4 lg:px-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedId}-${activeTab}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "timeline" && <TimelineTab events={events} />}
                  {activeTab === "notes" && <NotesTab notes={notes} />}
                  {activeTab === "tasks" && <TasksTab tasks={tasks} />}
                  {activeTab === "meetings" && <MeetingsTab meetings={meetings} />}
                  {activeTab === "files" && <FilesTab files={files} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
