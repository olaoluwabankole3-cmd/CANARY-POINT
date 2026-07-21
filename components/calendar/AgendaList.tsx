"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  RefreshCcw,
  Workflow,
  ClipboardCheck,
  Clock,
  PlusCircle,
  CalendarDays,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import clsx from "clsx";
import { calendarEvents as initialCalendarEvents } from "@/lib/mockData";
import { CalendarEvent } from "@/lib/types";

const typeMeta: Record<CalendarEvent["type"], { icon: typeof Users; color: string; label: string }> = {
  meeting: { icon: Users, color: "#C9A961", label: "Meeting" },
  renewal: { icon: RefreshCcw, color: "#3FBF8F", label: "Renewal" },
  workflow: { icon: Workflow, color: "#5B9BD5", label: "Workflow" },
  review: { icon: ClipboardCheck, color: "#E0A845", label: "Review" },
};

const filters: Array<{ id: "all" | CalendarEvent["type"]; label: string }> = [
  { id: "all", label: "All" },
  { id: "meeting", label: "Meetings" },
  { id: "renewal", label: "Renewals" },
  { id: "workflow", label: "Workflows" },
  { id: "review", label: "Reviews" },
];

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function AgendaList() {
  const [events, setEvents] = useState<CalendarEvent[]>(initialCalendarEvents);
  const [filter, setFilter] = useState<"all" | CalendarEvent["type"]>("all");
  const [selectedDay, setSelectedDay] = useState<number | null>(21); // default to Jul 21 (Today)
  const [showAddForm, setShowAddForm] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("10:00 AM");
  const [newType, setNewType] = useState<CalendarEvent["type"]>("meeting");
  const [newAttendees, setNewAttendees] = useState("");
  const [newSubsidiary, setNewSubsidiary] = useState("Nova Bank");

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !selectedDay) return;

    const newEvent: CalendarEvent = {
      id: `custom-cal-${Date.now()}`,
      title: newTitle,
      date: `Jul ${selectedDay}, 2026`,
      time: newTime,
      type: newType,
      attendees: newAttendees ? newAttendees.split(",").map((a) => a.trim()) : ["Ola Adekunle"],
      subsidiary: newSubsidiary || undefined,
    };

    setEvents((prev) => [newEvent, ...prev]);
    setNewTitle("");
    setNewTime("10:00 AM");
    setNewAttendees("");
    setShowAddForm(false);
  };

  // Filter events based on selected category filter AND selected day on calendar grid
  const filtered = useMemo(() => {
    let result = events;
    if (filter !== "all") {
      result = result.filter((e) => e.type === filter);
    }
    if (selectedDay !== null) {
      result = result.filter((e) => e.date === `Jul ${selectedDay}, 2026`);
    }
    return result;
  }, [events, filter, selectedDay]);

  const grouped = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    // Sort events by time before grouping
    const sorted = [...filtered].sort((a, b) => a.time.localeCompare(b.time));
    sorted.forEach((e) => {
      const list = map.get(e.date) ?? [];
      list.push(e);
      map.set(e.date, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  // July 2026 Calendar Month Generation (Starts on Wednesday)
  const calendarCells = useMemo(() => {
    const cells: Array<{ day: number | null; dateStr: string | null; events: CalendarEvent[] }> = [];
    // July 2026 starts on Wednesday, so Sunday, Monday, Tuesday are empty (or null)
    for (let i = 0; i < 3; i++) {
      cells.push({ day: null, dateStr: null, events: [] });
    }
    // Days 1 to 31
    for (let day = 1; day <= 31; day++) {
      const dateStr = `Jul ${day}, 2026`;
      const dayEvents = events.filter((e) => e.date === dateStr);
      cells.push({ day, dateStr, events: dayEvents });
    }
    // Fill remaining cells up to multiple of 7
    while (cells.length % 7 !== 0) {
      cells.push({ day: null, dateStr: null, events: [] });
    }
    return cells;
  }, [events]);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[280px_1fr]">
      {/* LEFT COLUMN: Calendar Grid & Quick Filters */}
      <div className="space-y-5">
        {/* July 2026 Calendar Card */}
        <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-4 shadow-glass">
          <div className="mb-4 flex items-center justify-between px-1">
            <div>
              <p className="text-[13px] font-bold text-ivory">July 2026</p>
              <p className="text-[10px] text-ivory/40">Canary Point Scheduler</p>
            </div>
            <div className="flex gap-1 text-ivory/35">
              <button disabled className="p-1 hover:text-ivory/70 disabled:opacity-30">
                <ChevronLeft size={14} />
              </button>
              <button disabled className="p-1 hover:text-ivory/70 disabled:opacity-30">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-2 text-center text-[11px] text-ivory/40 font-mono mb-2">
            {DAYS_OF_WEEK.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarCells.map((cell, idx) => {
              const isSelected = selectedDay === cell.day;
              const hasEvents = cell.events.length > 0;

              return (
                <button
                  key={idx}
                  disabled={cell.day === null}
                  onClick={() => {
                    if (cell.day) setSelectedDay(cell.day);
                  }}
                  className={clsx(
                    "relative flex aspect-square flex-col items-center justify-center rounded-lg text-[11px] font-medium transition-all",
                    cell.day === null
                      ? "opacity-0"
                      : isSelected
                      ? "bg-gold text-matte font-bold"
                      : "bg-white/[0.02] border border-white/[0.05] text-ivory hover:bg-white/[0.08]",
                    cell.day === 21 && !isSelected && "border-gold/50 text-gold font-semibold" // Today marker
                  )}
                >
                  <span>{cell.day}</span>
                  {hasEvents && (
                    <div className="absolute bottom-1 flex gap-0.5 justify-center">
                      {cell.events.slice(0, 3).map((e) => (
                        <span
                          key={e.id}
                          className="h-1 w-1 rounded-full"
                          style={{
                            backgroundColor: isSelected ? "#0a0a0b" : typeMeta[e.type]?.color || "#FFF",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {selectedDay && (
            <div className="mt-3.5 border-t border-white/[0.05] pt-3 flex items-center justify-between">
              <p className="text-[11.5px] text-ivory/50">
                Selected: <span className="text-gold font-medium">Jul {selectedDay}</span>
              </p>
              <button
                onClick={() => setSelectedDay(null)}
                className="text-[11px] text-ivory/30 hover:text-gold transition-colors"
              >
                Show All Days
              </button>
            </div>
          )}
        </div>

        {/* Category Filters */}
        <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-4 shadow-glass">
          <p className="mb-3 text-[11.5px] font-semibold text-ivory/60">Category Filters</p>
          <div className="flex flex-col gap-1">
            {filters.map((f) => {
              const count = f.id === "all" 
                ? events.length 
                : events.filter((e) => e.type === f.id).length;

              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={clsx(
                    "flex items-center justify-between rounded-lg px-2.5 py-2 text-[12px] font-medium transition-all duration-200",
                    filter === f.id
                      ? "bg-gold/10 text-gold"
                      : "text-ivory/50 hover:bg-white/[0.02] hover:text-ivory/80"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {f.id !== "all" && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: typeMeta[f.id as CalendarEvent["type"]].color }}
                      />
                    )}
                    {f.label}
                  </span>
                  <span className="font-mono text-[10.5px] opacity-45">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Agenda list & Create Event form */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[15px] font-bold text-ivory">
            {selectedDay ? `Agenda for July ${selectedDay}` : "Full Agenda Schedule"}
          </h2>
          <button
            onClick={() => {
              if (!selectedDay) setSelectedDay(21);
              setShowAddForm(!showAddForm);
            }}
            className="flex items-center gap-1.5 rounded-lg bg-gold/10 px-2.5 py-1.5 text-[11.5px] font-semibold text-gold transition-colors hover:bg-gold/15"
          >
            <PlusCircle size={13} />
            Add Event
          </button>
        </div>

        {/* Create Event Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleAddEvent}
              className="overflow-hidden rounded-2xl border border-gold/20 bg-charcoal/50 p-4 shadow-glass space-y-3"
            >
              <div className="flex items-center justify-between border-b border-white/[0.05] pb-2">
                <p className="text-[12px] font-bold text-gold flex items-center gap-1.5">
                  <CalendarDays size={13} />
                  Schedule Event for Jul {selectedDay}
                </p>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-ivory/30 hover:text-ivory/85"
                >
                  <X size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Event Title</label>
                  <input
                    required
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="E.g. Quarterly Advisory Council"
                    className="mt-1 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-ivory outline-none focus:border-gold/30"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Time</label>
                  <input
                    required
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="E.g. 2:30 PM"
                    className="mt-1 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-ivory outline-none focus:border-gold/30"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Event Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as CalendarEvent["type"])}
                    className="mt-1 w-full rounded-lg border border-white/[0.08] bg-charcoal px-2.5 py-1.5 text-[12px] text-ivory outline-none"
                  >
                    <option value="meeting">Meeting</option>
                    <option value="renewal">Renewal</option>
                    <option value="workflow">Workflow</option>
                    <option value="review">Review</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Attendees (comma-separated)</label>
                  <input
                    type="text"
                    value={newAttendees}
                    onChange={(e) => setNewAttendees(e.target.value)}
                    placeholder="Ola, Executive Sponsor, relationship-lead"
                    className="mt-1 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-ivory outline-none focus:border-gold/30"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Subsidiary</label>
                  <select
                    value={newSubsidiary}
                    onChange={(e) => setNewSubsidiary(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/[0.08] bg-charcoal px-2.5 py-1.5 text-[12px] text-ivory outline-none"
                  >
                    <option value="Nova Bank">Nova Bank</option>
                    <option value="Nova Finance">Nova Finance</option>
                    <option value="Nova Capital">Nova Capital</option>
                    <option value="Nova Insurance">Nova Insurance</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded-lg px-3 py-1.5 text-[11.5px] text-ivory/45 hover:bg-white/[0.03]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-gold px-4.5 py-1.5 text-[11.5px] font-bold text-matte transition-colors hover:bg-gold/90"
                >
                  Add Event
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Agenda List View */}
        <div className="space-y-4">
          {grouped.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-10 text-center shadow-glass">
              <CalendarDays size={24} className="mx-auto text-gold/50" />
              <p className="mt-3 text-[13px] text-ivory/45">No items scheduled for this query.</p>
              {selectedDay && (
                <button
                  onClick={() => setSelectedDay(null)}
                  className="mt-2.5 text-[11.5px] text-gold font-medium hover:underline"
                >
                  View full month agenda
                </button>
              )}
            </div>
          ) : (
            grouped.map(([date, dateEvents], groupIdx) => (
              <div key={date}>
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ivory/35">
                  {date}
                </p>
                <div className="space-y-2">
                  {dateEvents.map((event, i) => {
                    const meta = typeMeta[event.type];
                    const Icon = meta.icon;
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: (groupIdx * 2 + i) * 0.03 }}
                        className="flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-charcoal/40 p-4 shadow-glass"
                      >
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                          style={{ backgroundColor: `${meta.color}1F`, color: meta.color }}
                        >
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium text-ivory/90">{event.title}</p>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-ivory/45">
                            <span className="flex items-center gap-1.5">
                              <Clock size={11} />
                              {event.time}
                            </span>
                            <span>{event.attendees.join(", ")}</span>
                            {event.subsidiary && <span>· {event.subsidiary}</span>}
                          </div>
                        </div>
                        <span
                          className="shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                          style={{
                            borderColor: `${meta.color}40`,
                            color: meta.color,
                            backgroundColor: `${meta.color}14`,
                          }}
                        >
                          {meta.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
