import { useState } from "react";

const appointments = [
  { id: 1, patient: "Neba jane",      initials: "JD", time: "09:00 AM", condition: "Post-op Checkup",        status: "Confirmed",   age: 42, room: "A-104" },
  { id: 2, patient: "Debora Fuh",   initials: "SS", time: "10:30 AM", condition: "Hypertension Follow-up", status: "In Progress", age: 35, room: "B-201" },
  { id: 3, patient: "Namundo jennete",  initials: "MR", time: "01:00 PM", condition: "General Consultation",   status: "Pending",     age: 58, room: "A-106" },
  { id: 4, patient: "Elena Kingue", initials: "EG", time: "02:15 PM", condition: "Migraine Analysis",      status: "Confirmed",   age: 29, room: "C-302" },
  { id: 5, patient: "Tom Sanji",     initials: "TH", time: "03:45 PM", condition: "Diabetes Review",        status: "Pending",     age: 67, room: "B-205" },
];

const statusConfig = {
  "Confirmed":   { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0", dot: "#22c55e" },
  "In Progress": { bg: "#eff6ff", color: "#1e40af", border: "#bfdbfe", dot: "#3b82f6" },
  "Pending":     { bg: "#fffbeb", color: "#92400e", border: "#fde68a", dot: "#f59e0b" },
};

const avatarPalette = ["#0369a1", "#7c3aed", "#0f766e", "#b45309", "#be123c"];

const StatCard = ({ label, value, sub, accent }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        border: `1px solid ${hovered ? accent + "50" : "#e5e7eb"}`,
        borderRadius: "12px",
        padding: "24px",
        transition: "border-color 0.2s, box-shadow 0.2s",
        boxShadow: hovered ? `0 4px 20px ${accent}15` : "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: accent, marginBottom: "16px" }} />
      <div style={{ fontSize: "30px", fontWeight: 700, color: "#0f172a", letterSpacing: "-0.5px", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: "13px", color: "#6b7280", marginTop: "6px", fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: "12px", color: accent, marginTop: "4px" }}>{sub}</div>
    </div>
  );
};

export default function MedicalDashboard() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = appointments.filter(a =>
    a.patient.toLowerCase().includes(search.toLowerCase()) ||
    a.condition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8fafc",
      fontFamily: "'DM Sans', 'Helvetica Neue', Arial, sans-serif",
      color: "#0f172a",
    }}>
      {/* Left accent bar */}
      <div style={{
        position: "fixed", left: 0, top: 0, bottom: 0, width: "4px",
        background: "linear-gradient(180deg, #2563eb 0%, #0ea5e9 100%)",
        zIndex: 10,
      }} />

      <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "40px 32px" }}>

        {/* ── Header ── */}
        <header style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: "40px", flexWrap: "wrap", gap: "16px",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <div style={{
                width: "7px", height: "7px", borderRadius: "50%",
                background: "#22c55e", boxShadow: "0 0 0 3px #dcfce7",
              }} />
              <span style={{ fontSize: "12px", color: "#6b7280", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                On Duty · Saturday, April 18
              </span>
            </div>
            <h1 style={{ fontSize: "26px", fontWeight: 700, color: "#0f172a", margin: 0, letterSpacing: "-0.4px" }}>
              Dr. Dashboard
            </h1>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round"
                style={{ position: "absolute", left: "11px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search patients or conditions"
                style={{
                  background: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  padding: "9px 14px 9px 34px",
                  fontSize: "14px",
                  color: "#374151",
                  width: "255px",
                  outline: "none",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                }}
              />
            </div>
            <button style={{
              background: "#2563eb", color: "#ffffff", border: "none",
              borderRadius: "8px", padding: "9px 18px",
              fontSize: "14px", fontWeight: 600, cursor: "pointer",
            }}>
              + New Appointment
            </button>
          </div>
        </header>

        {/* ── Stat Cards ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px", marginBottom: "28px" }}>
          <StatCard label="Total Appointments" value="12" sub="+2 from yesterday"     accent="#2563eb" />
          <StatCard label="New Patients"        value="4"  sub="This week"            accent="#7c3aed" />
          <StatCard label="Surgeries Today"     value="2"  sub="Next at 11:00 AM"     accent="#0f766e" />
          <StatCard label="Avg Wait Time"       value="8m" sub="3 min below average"  accent="#b45309" />
        </div>

        {/* ── Vitals Row ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px", marginBottom: "28px" }}>
          {[
            { label: "Avg Heart Rate",     value: "74 bpm",   trend: "Stable",  color: "#dc2626" },
            { label: "Avg Blood Pressure", value: "118 / 76", trend: "Normal",  color: "#2563eb" },
            { label: "Avg SpO\u2082",      value: "98%",      trend: "Optimal", color: "#059669" },
          ].map((v, i) => (
            <div key={i} style={{
              background: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              padding: "16px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            }}>
              <div>
                <div style={{ fontSize: "12px", color: "#6b7280", marginBottom: "4px", fontWeight: 500 }}>{v.label}</div>
                <div style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", letterSpacing: "-0.3px" }}>{v.value}</div>
              </div>
              <span style={{
                fontSize: "11px", fontWeight: 600, color: v.color,
                background: v.color + "14", padding: "3px 10px", borderRadius: "20px",
                border: `1px solid ${v.color}25`,
              }}>{v.trend}</span>
            </div>
          ))}
        </div>

        {/* ── Patient Table ── */}
        <div style={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "14px",
          overflow: "hidden",
          boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        }}>
          <div style={{
            padding: "18px 24px",
            borderBottom: "1px solid #f1f5f9",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 600, color: "#0f172a" }}>Upcoming Patients</h2>
            <span style={{ fontSize: "13px", color: "#2563eb", cursor: "pointer", fontWeight: 500 }}>View full calendar</span>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  {["Time", "Patient", "Condition", "Room", "Status", ""].map((h, i) => (
                    <th key={i} style={{
                      padding: "11px 20px", textAlign: "left",
                      fontSize: "11px", fontWeight: 600, color: "#9ca3af",
                      textTransform: "uppercase", letterSpacing: "0.07em",
                      whiteSpace: "nowrap", borderBottom: "1px solid #f1f5f9",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((apt, i) => {
                  const s = statusConfig[apt.status];
                  const isSelected = selected === apt.id;
                  return (
                    <tr key={apt.id}
                      onClick={() => setSelected(isSelected ? null : apt.id)}
                      style={{
                        borderTop: "1px solid #f8fafc",
                        background: isSelected ? "#eff6ff" : "transparent",
                        cursor: "pointer",
                        transition: "background 0.12s",
                      }}
                      onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "#f9fafb"; }}
                      onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                    >
                      <td style={{ padding: "15px 20px", fontSize: "14px", fontWeight: 600, color: "#2563eb", whiteSpace: "nowrap" }}>
                        {apt.time}
                      </td>
                      <td style={{ padding: "15px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{
                            width: "32px", height: "32px", borderRadius: "50%",
                            background: avatarPalette[i % avatarPalette.length],
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "11px", fontWeight: 700, color: "#fff", flexShrink: 0,
                          }}>{apt.initials}</div>
                          <div>
                            <div style={{ fontSize: "14px", fontWeight: 600, color: "#111827" }}>{apt.patient}</div>
                            <div style={{ fontSize: "12px", color: "#9ca3af" }}>{apt.age} yrs</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "15px 20px", fontSize: "14px", color: "#374151" }}>{apt.condition}</td>
                      <td style={{ padding: "15px 20px", fontSize: "13px", color: "#6b7280", fontFamily: "monospace, monospace" }}>{apt.room}</td>
                      <td style={{ padding: "15px 20px" }}>
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: "5px",
                          background: s.bg, color: s.color,
                          border: `1px solid ${s.border}`,
                          padding: "3px 10px", borderRadius: "6px",
                          fontSize: "12px", fontWeight: 600,
                        }}>
                          <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: s.dot }} />
                          {apt.status}
                        </span>
                      </td>
                      <td style={{ padding: "15px 20px", textAlign: "right" }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                          stroke={isSelected ? "#2563eb" : "#d1d5db"} strokeWidth="2.2"
                          strokeLinecap="round" strokeLinejoin="round">
                          <polyline points={isSelected ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
                        </svg>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ padding: "48px", textAlign: "center", color: "#9ca3af", fontSize: "14px" }}>
                      No patients match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Expanded row detail */}
          {selected && (() => {
            const apt = appointments.find(a => a.id === selected);
            const s = statusConfig[apt.status];
            return (
              <div style={{
                margin: "0 16px 16px",
                background: "#f8fafc",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "18px 24px",
                display: "flex",
                gap: "48px",
                flexWrap: "wrap",
                alignItems: "center",
              }}>
                {[
                  { label: "Patient",   value: `${apt.patient}, ${apt.age} yrs` },
                  { label: "Scheduled", value: apt.time },
                  { label: "Room",      value: apt.room },
                  { label: "Reason",    value: apt.condition },
                ].map((d, i) => (
                  <div key={i}>
                    <div style={{ fontSize: "11px", color: "#9ca3af", marginBottom: "3px", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 600 }}>{d.label}</div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#111827" }}>{d.value}</div>
                  </div>
                ))}
                <div style={{ marginLeft: "auto", display: "flex", gap: "8px", flexShrink: 0 }}>
                  <button style={{
                    background: "transparent", border: "1px solid #d1d5db",
                    color: "#374151", borderRadius: "7px",
                    padding: "8px 16px", fontSize: "13px", fontWeight: 600, cursor: "pointer",
                  }}>
                    View Records
                  </button>
                  <button style={{
                    background: "#2563eb", border: "none",
                    color: "#ffffff", borderRadius: "7px",
                    padding: "8px 16px", fontSize: "13px", fontWeight: 600, cursor: "pointer",
                  }}>
                    Start Session
                  </button>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: "36px", color: "#cbd5e1", fontSize: "12px" }}>
          Hospitalbookam · Dr. X · April 18, 2026
        </div>

      </div>
    </div>
  );
}
