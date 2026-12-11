import { motion } from "motion/react";
import { PanelArrival } from "./MotionPrimitives";
import { DeviceCard } from "./DeviceCard";
import { DeviceEditor } from "./DeviceEditor";
import { lazy, Suspense } from "react";
const AccountPanel = lazy(() =>
  import("./AccountPanel").then((m) => ({ default: m.AccountPanel })),
);
import { CareTools } from "./CareTools";
import { ManualLibrary } from "./ManualLibrary";
import { Handoff } from "./Handoff";
import { useState, useEffect, useId, type FormEvent } from "react";
import { appliances } from "../diagnostics";
import {
  downloadText,
  summary,
  technicianBrief,
  type Workshop,
  type Device,
} from "../workshop";
import { Icon } from "./Icon";
import { BackupPanel } from "./BackupPanel";
import { calendarEvent, careStatus } from "../workshop-data";

const manuals = [
  { name: "LG", url: "https://www.lg.com/us/support/manuals-documents" },
  { name: "Samsung", url: "https://www.samsung.com/us/support/downloads/" },
  { name: "Whirlpool", url: "https://www.whirlpool.com/services/manuals.html" },
];
const views: Record<string, string> = {
  overview: "Overview",
  appliances: "My appliances",
  history: "Case history",
  library: "Care library",
  tools: "Tools",
  data: "Backup & data",
};
function readTab() {
  return (
    views[new URLSearchParams(location.search).get("view") || "overview"] ||
    "Overview"
  );
}
export function Workspace({
  workshop,
  onStart,
}: {
  workshop: Workshop;
  onStart: (id?: string, model?: string, deviceId?: string) => void;
}) {
  const [tab, setActiveTab] = useState(readTab),
    [search, setSearch] = useState(""),
    [filter, setFilter] = useState("all"),
    [expanded, setExpanded] = useState<string | null>(null),
    [adding, setAdding] = useState(false),
    [deviceConsent, setDeviceConsent] = useState(false);
  const [device, setDevice] = useState<Omit<Device, "id">>({
    name: "",
    category: "washer",
    model: "",
    careDate: "",
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const tabs = [
    "Overview",
    "My appliances",
    "Case history",
    "Care library",
    "Tools",
    "Backup & data",
  ];
  const indicatorId = useId();
  function setTab(next: string) {
    setActiveTab(next);
    const slug =
      Object.keys(views).find((key) => views[key] === next) || "overview";
    const url = new URL(location.href);
    url.searchParams.set("view", slug);
    if (url.href !== location.href) history.pushState(null, "", url);
  }
  useEffect(() => {
    const sync = () => setActiveTab(readTab());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const tabIcons = [
    "home",
    "washer",
    "bookmark",
    "book",
    "tool",
    "cloud",
  ] as const;
  const descriptions: Record<string, string> = {
    Overview: "A little attention today. Fewer surprises tomorrow.",
    "My appliances": "A place for the things that keep your home running.",
    "Case history": "Your observations, saved for the next conversation.",
    "Care library": "The right document makes a useful difference.",
    Tools: "Practical answers. No AI request needed.",
    "Backup & data": "Your records, on your terms.",
  };
  const reminders = workshop.data.devices
    .filter((d) => d.careDate)
    .sort((a, b) => a.careDate.localeCompare(b.careDate));
  const cases = workshop.data.cases.filter(
    (c) =>
      (filter === "all" || c.status === filter) &&
      `${c.appliance} ${appliances.find((a) => a.id === c.appliance)?.name || ""} ${c.model} ${c.symptom} ${c.notes}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  function add(e: FormEvent) {
    e.preventDefault();
    const careDate = String(
      new FormData(e.currentTarget as HTMLFormElement).get("careDate") || "",
    );
    if (
      editing
        ? workshop.updateDevice(editing, {
            ...device,
            careDate,
            name: device.name.trim(),
          })
        : workshop.addDevice({ ...device, careDate, name: device.name.trim() })
    ) {
      setAdding(false);
      setDevice({ name: "", category: "washer", model: "", careDate: "" });
      setDeviceConsent(false);
      setEditing(null);
    }
  }
  return (
    <section
      className="section workspace"
      id="workspace"
      aria-labelledby="workspace-title"
    >
      <div className="workspace-banner">
        <div>
          <p className="eyebrow">YOUR PERSONAL CARE DESK</p>
          <h1 id="workspace-title">
            A home for <em>better care.</em>
          </h1>
          <p>Keep the everyday working, a little longer.</p>
        </div>
        <button className="button dark" onClick={() => onStart()}>
          <Icon name="plus" size={18} /> New analysis
        </button>
      </div>
      <div className="workspace-layout">
        <aside className="workspace-sidebar">
          <p className="eyebrow sidebar-label">YOUR WORKSPACE</p>
          <div
            className="workspace-tabs"
            role="tablist"
            aria-label="Care workspace"
          >
            {tabs.map((t, i) => (
              <button
                id={`tab-${i}`}
                aria-controls={`panel-${i}`}
                role="tab"
                aria-selected={tab === t}
                tabIndex={tab === t ? 0 : -1}
                key={t}
                onClick={() => setTab(t)}
                onKeyDown={(e) => {
                  if (
                    [
                      "ArrowRight",
                      "ArrowLeft",
                      "ArrowDown",
                      "ArrowUp",
                      "Home",
                      "End",
                    ].includes(e.key)
                  ) {
                    e.preventDefault();
                    const next =
                      e.key === "Home"
                        ? 0
                        : e.key === "End"
                          ? tabs.length - 1
                          : (i +
                              (["ArrowRight", "ArrowDown"].includes(e.key)
                                ? 1
                                : -1) +
                              tabs.length) %
                            tabs.length;
                    setTab(tabs[next]);
                    document.getElementById(`tab-${next}`)?.focus();
                  }
                }}
              >
                {tab === t ? (
                  <motion.span
                    className="active-tab-surface"
                    layoutId={`${indicatorId}-active-tab`}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                ) : null}
                <Icon name={tabIcons[i]} size={19} />
                <span>{t}</span>
                {i === 1 || i === 2 ? (
                  <span className="nav-count">
                    {i === 1
                      ? workshop.data.devices.length
                      : workshop.data.cases.length}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
          <a className="sidebar-studio" href="/scan">
            <Icon name="camera" size={25} />
            <strong>A fresh perspective.</strong>
            <span>Open the repair studio</span>
            <Icon name="arrow" size={18} />
          </a>
          <p className="sidebar-privacy">
            <Icon name="shield" size={15} /> Local by default. Yours to keep.
          </p>
        </aside>
        <div className="workspace-content">
          <div className="workspace-panel-heading">
            <p className="eyebrow">CARE DESK / {tab.toUpperCase()}</p>
            <h2>{tab === "Overview" ? "The bigger picture." : tab}</h2>
            <p>{descriptions[tab]}</p>
          </div>
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
            role="tabpanel"
            id={`panel-${tabs.indexOf(tab)}`}
            aria-labelledby={`tab-${tabs.indexOf(tab)}`}
            tabIndex={0}
          >
            {tab === "Overview" ? (
              <>
                <div className="workspace-stats">
                  <button onClick={() => setTab("My appliances")}>
                    <strong>
                      {workshop.data.devices.length.toString().padStart(2, "0")}
                    </strong>
                    <span>
                      Appliances in your home <Icon name="arrow" size={18} />
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setTab("Case history");
                      setFilter("open");
                    }}
                  >
                    <strong>
                      {workshop.data.cases
                        .filter((c) => c.status === "open")
                        .length.toString()
                        .padStart(2, "0")}
                    </strong>
                    <span>
                      Open cases <Icon name="arrow" size={18} />
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setTab("Case history");
                      setFilter("resolved");
                    }}
                  >
                    <strong>
                      {workshop.data.cases
                        .filter((c) => c.status === "resolved")
                        .length.toString()
                        .padStart(2, "0")}
                    </strong>
                    <span>
                      Marked resolved by you <Icon name="arrow" size={18} />
                    </span>
                  </button>
                </div>
                <div className="workspace-shortcuts">
                  <a href="/scan">
                    <Icon name="camera" />
                    <span>
                      <strong>Show us the problem</strong>
                      <small>Camera or photo intake</small>
                    </span>
                    <Icon name="arrow" size={18} />
                  </a>
                  <button onClick={() => setTab("Care library")}>
                    <Icon name="book" />
                    <span>
                      <strong>Find your manual</strong>
                      <small>Search exact-model references</small>
                    </span>
                    <Icon name="arrow" size={18} />
                  </button>
                </div>
                <div className="care-reminders">
                  <div className="panel-heading">
                    <div>
                      <h3>Upcoming care</h3>
                      <p>
                        Your chosen dates, with no background service or
                        notification fee.
                      </p>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => setTab("My appliances")}
                    >
                      Manage care dates
                    </button>
                  </div>
                  {reminders.length ? (
                    <ul>
                      {reminders.slice(0, 5).map((d) => (
                        <li key={d.id}>
                          <div>
                            <strong>{d.name}</strong>
                            <span>
                              {d.careDate} · {careStatus(d)}
                            </span>
                          </div>
                          <button
                            className="text-button"
                            onClick={() => workshop.completeCare(d.id)}
                          >
                            Mark care done
                          </button>
                          <button
                            className="text-button"
                            onClick={() =>
                              downloadText(
                                "reparo-care.ics",
                                calendarEvent(d),
                                "text/calendar;charset=utf-8",
                              )
                            }
                          >
                            Add to calendar
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="reminder-empty">
                      <Icon name="calendar" size={28} />
                      <div>
                        <strong>A little planning goes a long way.</strong>
                        <p>
                          Add a care date to an appliance and your reminders
                          will appear here.
                        </p>
                      </div>
                      <button
                        className="text-button"
                        onClick={() => setTab("My appliances")}
                      >
                        Add a care date <Icon name="arrow" size={16} />
                      </button>
                    </div>
                  )}
                  <p className="field-note">
                    Marking care done records your action; it does not certify
                    safety. Calendar exports include your chosen repeat interval
                    and do not auto-sync.
                  </p>
                </div>
                <div className="workspace-welcome">
                  <Icon name="spark" size={32} />
                  <div>
                    <h3>Start with what you’ve noticed.</h3>
                    <p>
                      Describe symptoms, add an exterior photo, and explore
                      possible explanations with AI. Save the useful details for
                      a technician.
                    </p>
                  </div>
                  <button className="text-button" onClick={() => onStart()}>
                    Start a case <Icon name="arrow" size={18} />
                  </button>
                </div>
              </>
            ) : null}
            {tab === "My appliances" ? (
              <>
                <div className="panel-heading">
                  <p>
                    Keep model details and your next care date in one place.
                  </p>
                  <button
                    className="text-button"
                    onClick={() => {
                      setAdding(!adding);
                      setEditing(null);
                      setDevice({
                        name: "",
                        category: "washer",
                        model: "",
                        careDate: "",
                      });
                      setDeviceConsent(false);
                    }}
                  >
                    {adding ? "Cancel" : "Add appliance"}
                    <Icon name="plus" size={17} />
                  </button>
                </div>
                {adding ? (
                  <PanelArrival id={editing || "new-device"}>
                    <DeviceEditor
                      add={add}
                      device={device}
                      setDevice={setDevice}
                      editing={editing}
                      deviceConsent={deviceConsent}
                      setDeviceConsent={setDeviceConsent}
                    />
                  </PanelArrival>
                ) : null}
                <div className="device-list">
                  {workshop.data.devices.length ? (
                    workshop.data.devices.map((d) => (
                      <DeviceCard
                        key={d.id}
                        d={d}
                        workshop={workshop}
                        onStart={onStart}
                        onEdit={(device) => {
                          setDevice({ ...device });
                          setEditing(device.id);
                          setAdding(true);
                          setDeviceConsent(true);
                          requestAnimationFrame(() =>
                            document
                              .querySelector<HTMLInputElement>(
                                ".device-form input",
                              )
                              ?.focus(),
                          );
                        }}
                        onHistory={(device) => {
                          setTab("Case history");
                          setSearch(device.model || device.category);
                        }}
                      />
                    ))
                  ) : (
                    <div className="empty-state">
                      <Icon name="washer" size={38} />
                      <h3>Your appliances, thoughtfully organized.</h3>
                      <p>
                        Add your first appliance above. Details stay on this
                        browser.
                      </p>
                    </div>
                  )}
                </div>
              </>
            ) : null}
            {tab === "Case history" ? (
              <>
                <div className="history-filters">
                  <label>
                    <span className="sr-only">Search cases</span>
                    <input
                      type="search"
                      placeholder="Search symptoms, model, or notes…"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </label>
                  <label>
                    <span className="sr-only">Filter status</span>
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      <option value="all">All cases</option>
                      <option value="open">Open</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </label>
                </div>
                {cases.length ? (
                  cases.map((c) => (
                    <article className="history-case" key={c.id}>
                      <button
                        className="case-header"
                        aria-expanded={expanded === c.id}
                        onClick={() =>
                          setExpanded(expanded === c.id ? null : c.id)
                        }
                      >
                        <div>
                          <span className="eyebrow">
                            {appliances.find((a) => a.id === c.appliance)?.name}{" "}
                            / {new Date(c.date).toLocaleDateString()}
                          </span>
                          <h3>{c.symptom}</h3>
                        </div>
                        <span
                          className={`case-status ${c.result.stop ? "hazard" : ""}`}
                        >
                          {c.result.stop ? "Safety stop" : c.status}
                        </span>
                        <Icon name="plus" size={19} />
                      </button>
                      {expanded === c.id ? (
                        <div className="case-body">
                          <Handoff
                            text={summary(c, c.result)}
                            brief={technicianBrief(c, c.result)}
                          />
                          {c.imported ? (
                            <p className="field-note">
                              Imported archive — not a fresh analysis. Its
                              contents have not been verified by Reparo.
                            </p>
                          ) : null}
                          {c.result.notice ? (
                            <p className="field-note">{c.result.notice}</p>
                          ) : null}
                          <p>{c.notes}</p>
                          {c.result.hypotheses.map((h, i) => (
                            <p key={`hypothesis-${i}`}>
                              <strong>{h.title}</strong> — {h.reason}{" "}
                              Uncertainty: {h.uncertainty}
                            </p>
                          ))}
                          <ul>
                            {c.result.checks.map((s, i) => (
                              <li key={`item-${i}`}>{s}</li>
                            ))}
                          </ul>
                          <div className="case-actions">
                            <button
                              className="text-button"
                              onClick={() =>
                                downloadText(
                                  "reparo-case.txt",
                                  summary(c, c.result),
                                )
                              }
                            >
                              Export summary
                            </button>
                            <button
                              className="text-button"
                              onClick={() =>
                                workshop.updateCase(c.id, {
                                  status:
                                    c.status === "open" ? "resolved" : "open",
                                })
                              }
                            >
                              {c.status === "open" ? "Mark resolved" : "Reopen"}
                            </button>
                            <button
                              className="text-button"
                              onClick={() => setDeleteId(c.id)}
                            >
                              Delete case
                            </button>
                          </div>
                          <p className="field-note">
                            Resolved is your record only, not a safety
                            certification.
                          </p>
                          <div className="case-actions">
                            <span>Was this useful?</span>
                            {(["helpful", "unclear"] as const).map((r) => (
                              <button
                                className="text-button"
                                aria-pressed={c.rating === r}
                                key={r}
                                onClick={() =>
                                  workshop.updateCase(c.id, { rating: r })
                                }
                              >
                                {r === c.rating ? "✓ " : ""}
                                {r}
                              </button>
                            ))}
                          </div>
                          {deleteId === c.id ? (
                            <div className="delete-confirm" role="alert">
                              <p>Delete this saved case from this browser?</p>
                              <button
                                className="text-button"
                                onClick={() => {
                                  workshop.deleteCase(c.id);
                                  setDeleteId(null);
                                }}
                              >
                                Delete permanently
                              </button>
                              <button
                                className="text-button"
                                onClick={() => setDeleteId(null)}
                              >
                                Keep case
                              </button>
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </article>
                  ))
                ) : (
                  <div className="empty-state">
                    <h3>
                      {search || filter !== "all"
                        ? "No matching cases."
                        : "A little history goes a long way."}
                    </h3>
                    <p>
                      Saved cases appear here. Choose “Save case” after an
                      analysis to keep one.
                    </p>
                    <button className="text-button" onClick={() => onStart()}>
                      Start an analysis
                    </button>
                  </div>
                )}
              </>
            ) : null}
            {tab === "Care library" ? (
              <>
                <div className="panel-heading">
                  <p>
                    Start with the instructions for your exact model. These
                    links open manufacturer support portals; they are not
                    retrieved evidence for AI results.
                  </p>
                </div>
                <ManualLibrary />
                <div className="manual-links">
                  {manuals.map((m) => (
                    <a
                      href={m.url}
                      key={m.name}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="eyebrow">MANUFACTURER SUPPORT</span>
                      <h3>{m.name} manuals</h3>
                      <span>
                        Find your exact model <Icon name="arrow" size={18} />
                      </span>
                    </a>
                  ))}
                </div>
                <div className="care-notes">
                  {[
                    [
                      "Before a service visit",
                      "Collect your model number, visible error codes, when symptoms started, and existing observations. Export the case summary to share with your technician.",
                    ],
                    [
                      "A photo with a purpose",
                      "A display, exterior label, or visible external damage may add context. Never expose internal components or run a faulty appliance to collect evidence.",
                    ],
                    [
                      "Know the limits",
                      "AI suggestions are unverified possibilities. Only exact-model manual passages you choose can support citations. Never use AI output as proof that an appliance is safe.",
                    ],
                  ].map(([title, text]) => (
                    <details key={title}>
                      <summary>
                        {title}
                        <Icon name="plus" size={18} />
                      </summary>
                      <p>{text}</p>
                    </details>
                  ))}
                </div>
              </>
            ) : null}
            {tab === "Tools" ? <CareTools /> : null}
            {tab === "Backup & data" ? (
              <>
                <Suspense fallback={<p>Loading account…</p>}>
                  <AccountPanel workshop={workshop} />
                </Suspense>
                <BackupPanel workshop={workshop} />
              </>
            ) : null}
          </motion.div>
          {workshop.error ? (
            <p role="alert" className="error-message">
              {workshop.error}
            </p>
          ) : null}
          <p className="field-note">
            Records stay on this browser unless you choose an account and upload
            a cloud copy in Backup & data. Clearing browser data removes local
            records, receipts and manuals.
          </p>
        </div>
      </div>
    </section>
  );
}
