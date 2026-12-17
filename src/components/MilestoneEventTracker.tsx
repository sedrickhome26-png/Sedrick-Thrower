/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Download,
  MapPin,
  Users,
  FileText,
  RotateCcw,
  Check
} from "lucide-react";

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  location: string;
  notes: string;
  completed: boolean;
}

interface PrepTask {
  id: string;
  label: string;
  category: string;
  done: boolean;
}

const STORAGE_KEY_SCHEDULE = "milestone_112326_schedule_v1";
const STORAGE_KEY_TASKS = "milestone_112326_tasks_v1";
const STORAGE_KEY_NOTES = "milestone_112326_notes_v1";

const DEFAULT_SCHEDULE: ScheduleItem[] = [
  {
    id: "evt-1",
    time: "00:47",
    title: "Milestone Opening & Date Transition",
    location: "Private Residence / Virtual Stream",
    notes: "Initial milestone mark for November 23, 2026.",
    completed: false
  },
  {
    id: "evt-2",
    time: "10:00",
    title: "Guest Arrival & Morning Reception",
    location: "Main Venue Hall",
    notes: "Welcome refreshments, registration, and photography.",
    completed: false
  },
  {
    id: "evt-3",
    time: "13:00",
    title: "Main Program & Commemorative Presentation",
    location: "Auditorium / Banquet Room",
    notes: "Keynote remarks, personal reflections, and milestone recognition.",
    completed: false
  },
  {
    id: "evt-4",
    time: "18:30",
    title: "Evening Celebration Dinner & Toast",
    location: "Dining Pavilion",
    notes: "Formal dinner service with family, friends, and invited guests.",
    completed: false
  }
];

const DEFAULT_TASKS: PrepTask[] = [
  { id: "task-1", label: "Confirm final guest list and RSVPs", category: "Guests", done: false },
  { id: "task-2", label: "Verify venue booking and seating layout", category: "Logistics", done: false },
  { id: "task-3", label: "Finalize run-of-show timing and speaker notes", category: "Program", done: false },
  { id: "task-4", label: "Test audio, lighting, and livestream equipment", category: "Technical", done: false },
  { id: "task-5", label: "Send calendar invitations and arrival instructions", category: "Communications", done: false }
];

// Target date: November 23, 2026
const TARGET_DATE_ISO = "2026-11-23T00:47:00";

function formatTwoDigits(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function getCountdownParts(nowMs: number, targetMs: number) {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return {
      isReached: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSecondsRemaining: 0
    };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isReached: false,
    days,
    hours,
    minutes,
    seconds,
    totalSecondsRemaining: totalSeconds
  };
}

export default function MilestoneEventTracker() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [targetTimeMode, setTargetTimeMode] = useState<"00:47" | "00:00" | "12:00">("00:47");

  const [schedule, setSchedule] = useState<ScheduleItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SCHEDULE);
      return saved ? JSON.parse(saved) : DEFAULT_SCHEDULE;
    } catch {
      return DEFAULT_SCHEDULE;
    }
  });

  const [tasks, setTasks] = useState<PrepTask[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TASKS);
      return saved ? JSON.parse(saved) : DEFAULT_TASKS;
    } catch {
      return DEFAULT_TASKS;
    }
  });

  const [eventNotes, setEventNotes] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_NOTES) || "";
    } catch {
      return "";
    }
  });

  // New schedule item inputs
  const [newTime, setNewTime] = useState("15:00");
  const [newTitle, setNewTitle] = useState("");
  const [newLocation, setNewLocation] = useState("");

  // New checklist task input
  const [newTaskLabel, setNewTaskLabel] = useState("");
  const [newTaskCategory, setNewTaskCategory] = useState("Logistics");

  // Feedback banner
  const [exportedBanner, setExportedBanner] = useState(false);

  // Live 1-second clock tick
  useEffect(() => {
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Persist changes locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SCHEDULE, JSON.stringify(schedule));
    } catch {
      // ignore storage quota issues
    }
  }, [schedule]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTES, eventNotes);
    } catch {
      // ignore
    }
  }, [eventNotes]);

  const targetMs = useMemo(() => {
    const iso = `2026-11-23T${targetTimeMode}:00`;
    return new Date(iso).getTime();
  }, [targetTimeMode]);

  const countdown = useMemo(() => getCountdownParts(nowMs, targetMs), [nowMs, targetMs]);

  const taskCompletion = useMemo(() => {
    if (tasks.length === 0) return { done: 0, total: 0, pct: 0 };
    const done = tasks.filter((t) => t.done).length;
    return {
      done,
      total: tasks.length,
      pct: Math.round((done / tasks.length) * 100)
    };
  }, [tasks]);

  const scheduleCompletion = useMemo(() => {
    if (schedule.length === 0) return { done: 0, total: 0 };
    return {
      done: schedule.filter((s) => s.completed).length,
      total: schedule.length
    };
  }, [schedule]);

  const handleAddScheduleItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    const item: ScheduleItem = {
      id: `evt-${Date.now()}`,
      time: newTime || "12:00",
      title: trimmed,
      location: newLocation.trim() || "TBD",
      notes: "",
      completed: false
    };

    setSchedule((prev) => [...prev, item].sort((a, b) => a.time.localeCompare(b.time)));
    setNewTitle("");
    setNewLocation("");
  };

  const toggleScheduleComplete = (id: string) => {
    setSchedule((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const removeScheduleItem = (id: string) => {
    setSchedule((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskLabel.trim();
    if (!trimmed) return;

    const task: PrepTask = {
      id: `task-${Date.now()}`,
      label: trimmed,
      category: newTaskCategory,
      done: false
    };

    setTasks((prev) => [...prev, task]);
    setNewTaskLabel("");
  };

  const toggleTaskDone = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleResetDefaults = () => {
    setSchedule(DEFAULT_SCHEDULE);
    setTasks(DEFAULT_TASKS);
    setEventNotes("");
  };

  // Generate and download a valid .ics calendar file
  const handleExportIcs = () => {
    const startCompact = `20261123T${targetTimeMode.replace(":", "")}00`;
    const endCompact = "20261123T220000";
    const summary = "Ascension Day and Coronation — Milestone Event (11/23/26)";
    const descriptionLines = schedule
      .map((s) => `${s.time} - ${s.title} (${s.location})`)
      .join("\\n");

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Milestone Event Tracker//EN",
      "BEGIN:VEVENT",
      `UID:milestone-20261123-${Date.now()}@local`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
      `DTSTART:${startCompact}`,
      `DTEND:${endCompact}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${descriptionLines || "Scheduled milestone celebration for November 23, 2026."}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "milestone-event-2026-11-23.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportedBanner(true);
    setTimeout(() => setExportedBanner(false), 3500);
  };

  return (
    <div className="space-y-6 text-white font-sans">
      {/* Header & Live Countdown Block */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900/95 via-black to-slate-950 border border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300 uppercase tracking-widest mb-1.5">
              <Calendar className="w-4 h-4" />
              <span>Scheduled Event Milestone</span>
              <span aria-hidden="true">·</span>
              <span>Monday, November 23, 2026</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Ascension Day &amp; Coronation — Event Planner (11/23/26)
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1.5">
              <span>Live Countdown Timer</span>
              <span aria-hidden="true">·</span>
              <span>Run-of-Show Itinerary</span>
              <span aria-hidden="true">·</span>
              <span>Preparation Checklist</span>
              <span aria-hidden="true">·</span>
              <span>Calendar Export (.ics)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleExportIcs}
              className="px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 font-mono text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2"
            >
              {exportedBanner ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
              <span>{exportedBanner ? "Calendar File Saved" : "Export .ics Calendar"}</span>
            </button>
            <button
              onClick={handleResetDefaults}
              className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-mono text-xs transition-colors cursor-pointer flex items-center gap-1.5"
              title="Reset itinerary and checklist to defaults"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Countdown Readout */}
        <div className="pt-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {countdown.isReached
                  ? "Target date and time reached (Nov 23, 2026)"
                  : `Time Remaining Until Nov 23, 2026 at ${targetTimeMode} (Local Time)`}
              </span>
            </div>

            {/* Interactive Segmented Control for Target Time */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/10 font-mono text-[11px]">
              {(["00:47", "00:00", "12:00"] as const).map((timeOpt) => (
                <button
                  key={timeOpt}
                  onClick={() => setTargetTimeMode(timeOpt)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    targetTimeMode === timeOpt
                      ? "bg-amber-500/25 text-amber-200 font-bold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {timeOpt === "00:47" ? "12:47 AM" : timeOpt === "00:00" ? "12:00 AM" : "12:00 PM"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Days", value: formatTwoDigits(countdown.days) },
              { label: "Hours", value: formatTwoDigits(countdown.hours) },
              { label: "Minutes", value: formatTwoDigits(countdown.minutes) },
              { label: "Seconds", value: formatTwoDigits(countdown.seconds) }
            ].map((unit) => (
              <div
                key={unit.label}
                className="p-4 rounded-xl bg-black/50 border border-white/10 flex flex-col items-center justify-center text-center"
              >
                <span className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-white tabular-nums">
                  {unit.value}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mt-1">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* Summary Metrics Row */}
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
            <div className="flex flex-wrap items-center gap-3">
              <span>Target ISO: {TARGET_DATE_ISO.split("T")[0]} {targetTimeMode}</span>
              <span aria-hidden="true">·</span>
              <span>Itinerary Segments: {scheduleCompletion.done}/{scheduleCompletion.total} completed</span>
              <span aria-hidden="true">·</span>
              <span>Readiness: {taskCompletion.pct}% ({taskCompletion.done}/{taskCompletion.total} tasks)</span>
            </div>
            <span className="text-emerald-400">
              {countdown.isReached ? "Event Active" : "Local Clock Synchronized"}
            </span>
          </div>
        </div>
      </div>

      {/* Two-Column Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Day-of Schedule / Itinerary (7 cols) */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                November 23, 2026 Run-of-Show
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Organize scheduled segments, locations, and check off milestones as they happen.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {schedule.length} {schedule.length === 1 ? "item" : "items"}
            </span>
          </div>

          {/* Add Schedule Item Form */}
          <form onSubmit={handleAddScheduleItem} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="time"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              aria-label="Event time"
              className="sm:col-span-3 px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
            />
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add schedule segment title..."
              aria-label="Segment title"
              className="sm:col-span-5 px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="Location"
              aria-label="Segment location"
              className="sm:col-span-2 px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={!newTitle.trim()}
              className="sm:col-span-2 px-3 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-40 border border-amber-400/40 text-amber-200 font-mono text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>

          {/* Schedule List */}
          <div className="space-y-2.5">
            <AnimatePresence initial={false}>
              {schedule.length === 0 ? (
                <div className="p-6 text-center rounded-xl border border-dashed border-white/10 text-xs font-mono text-slate-500">
                  No schedule segments yet. Add your first timeline item above.
                </div>
              ) : (
                schedule.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                      item.completed
                        ? "bg-emerald-950/15 border-emerald-500/25"
                        : "bg-black/40 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        onClick={() => toggleScheduleComplete(item.id)}
                        aria-label={`Mark ${item.title} as ${item.completed ? "incomplete" : "complete"}`}
                        className="mt-0.5 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer shrink-0"
                      >
                        {item.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                      </button>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                            {item.time}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span
                            className={`text-sm font-semibold ${
                              item.completed ? "line-through text-slate-400" : "text-white"
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-500" />
                            {item.location}
                          </span>
                          {item.notes && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-slate-500">{item.notes}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeScheduleItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Preparation Checklist & Event Notes (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Checklist Card */}
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-cyan-400" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                  Preparation Checklist
                </h3>
              </div>
              <span className="text-xs font-mono text-cyan-300 font-bold">
                {taskCompletion.pct}% Ready
              </span>
            </div>

            {/* Readiness Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${taskCompletion.pct}%` }}
              />
            </div>

            {/* Add Task Form */}
            <form onSubmit={handleAddTask} className="flex items-center gap-2">
              <input
                type="text"
                value={newTaskLabel}
                onChange={(e) => setNewTaskLabel(e.target.value)}
                placeholder="Add preparation task..."
                aria-label="New preparation task"
                className="flex-1 px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value)}
                aria-label="Task category"
                className="px-2.5 py-2 rounded-lg bg-black/60 border border-white/10 text-xs font-mono text-slate-300 focus:outline-none focus:border-cyan-400"
              >
                <option value="Logistics">Logistics</option>
                <option value="Guests">Guests</option>
                <option value="Program">Program</option>
                <option value="Technical">Technical</option>
                <option value="Communications">Comms</option>
              </select>
              <button
                type="submit"
                disabled={!newTaskLabel.trim()}
                className="px-3 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-40 border border-cyan-400/40 text-cyan-200 font-mono text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Task List */}
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="p-2.5 rounded-lg bg-black/40 border border-white/5 hover:border-white/15 flex items-center justify-between gap-2 transition-colors"
                >
                  <button
                    onClick={() => toggleTaskDone(task.id)}
                    className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
                  >
                    {task.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-xs truncate ${
                          task.done ? "line-through text-slate-500" : "text-slate-100"
                        }`}
                      >
                        {task.label}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">{task.category}</div>
                    </div>
                  </button>
                  <button
                    onClick={() => removeTask(task.id)}
                    aria-label={`Delete task ${task.label}`}
                    className="p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Notes Card */}
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-white">
                  Event Notes &amp; Reminders
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">Saved locally</span>
            </div>
            <textarea
              value={eventNotes}
              onChange={(e) => setEventNotes(e.target.value)}
              rows={4}
              placeholder="Write speech drafts, catering contacts, travel details, or reminders for November 23, 2026..."
              className="w-full p-3 rounded-xl bg-black/50 border border-white/10 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-400 resize-y"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
