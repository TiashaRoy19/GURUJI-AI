import React, { useEffect, useMemo, useState } from "react";
import * as I from "lucide-react";
import "./styles.css";

const roles = {
  student: { name: "Aarav Mehta", label: "Student", initials: "AM" },
  faculty: { name: "Dr. Meera Iyer", label: "Faculty", initials: "MI" },
  admin: { name: "Rohan Kapoor", label: "College Admin", initials: "RK" },
  parent: { name: "Sunita Mehta", label: "Parent", initials: "SM" },
};
const nav = {
  student: [
    ["Overview", I.LayoutDashboard],
    ["AI Tutor", I.Sparkles],
    ["Study plan", I.CalendarDays],
    ["My courses", I.BookOpen],
    ["Career", I.BriefcaseBusiness],
    ["Peer squads", I.Users],
    ["Messages", I.MessageCircle],
  ],
  faculty: [
    ["Overview", I.LayoutDashboard],
    ["Attendance", I.ClipboardCheck],
    ["Assessments", I.FileText],
    ["AI paper studio", I.Sparkles],
    ["Students", I.Users],
    ["Messages", I.MessageCircle],
  ],
  admin: [
    ["Overview", I.LayoutDashboard],
    ["Students", I.GraduationCap],
    ["Faculty", I.Users],
    ["Academics", I.BookOpen],
    ["Placements", I.BriefcaseBusiness],
    ["Moderation", I.ShieldCheck],
    ["Settings", I.Settings],
  ],
  parent: [
    ["Overview", I.LayoutDashboard],
    ["My child", I.Heart],
    ["Attendance", I.ClipboardCheck],
    ["Progress", I.TrendingUp],
    ["Messages", I.MessageCircle],
  ],
};
const events = [
  {
    day: "18",
    mon: "JUN",
    title: "Data Structures quiz",
    meta: "10:00 AM · Lab 3",
    color: "violet",
  },
  {
    day: "20",
    mon: "JUN",
    title: "DBMS assignment",
    meta: "Due by 11:59 PM",
    color: "orange",
  },
  {
    day: "24",
    mon: "JUN",
    title: "TCS placement drive",
    meta: "9:30 AM · Main auditorium",
    color: "green",
  },
];
const taskIds = ["task_trees", "task_dbms", "task_squad"];
async function api(path, options = {}) {
  const response = await fetch(`/api/v1${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
function Logo() {
  return (
    <div className="logo">
      <div className="logoMark">
        <I.Sprout size={22} />
      </div>
      <span>
        guruji<span>.ai</span>
      </span>
    </div>
  );
}
function Avatar({ role, size = "" }) {
  return <div className={"avatar " + size}>{roles[role].initials}</div>;
}
function Ring({ value = 84, small = false }) {
  return (
    <div className={"ring " + (small ? "small" : "")} style={{ "--p": value }}>
      <div>
        <strong>{value}</strong>
        <span>/100</span>
      </div>
    </div>
  );
}
function Sparkline() {
  return (
    <svg className="spark" viewBox="0 0 250 60" preserveAspectRatio="none">
      <path
        d="M2 50 C30 45,35 40,55 43 S85 28,105 34 S135 19,155 24 S185 16,205 20 S230 8,248 9"
        fill="none"
        stroke="#6954e8"
        strokeWidth="3"
      />
      <path
        d="M2 50 C30 45,35 40,55 43 S85 28,105 34 S135 19,155 24 S185 16,205 20 S230 8,248 9 L248 60 L2 60Z"
        fill="url(#g)"
      />
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#6954e8" stopOpacity=".2" />
          <stop offset="1" stopColor="#6954e8" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
function Shell({ role, setRole, children, active, setActive }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="app">
      <aside className={open ? "open" : ""}>
        <div className="asideTop">
          <Logo />
          <button className="close" onClick={() => setOpen(false)}>
            <I.X />
          </button>
        </div>
        <div className="college">
          <div className="collegeIcon">SV</div>
          <div>
            <b>St. Victoria College</b>
            <small>Engineering & Technology</small>
          </div>
          <I.ChevronsUpDown size={15} />
        </div>
        <nav>
          {nav[role].map(([x, Icon]) => (
            <button
              className={active === x ? "active" : ""}
              onClick={() => {
                setActive(x);
                setOpen(false);
              }}
              key={x}
            >
              <Icon size={19} />
              {x}
              {x === "Messages" && <em>3</em>}
            </button>
          ))}
        </nav>
        <div className="asideBottom">
          <div className="help">
            <I.CircleHelp size={19} />
            <div>
              <b>Need a hand?</b>
              <small>Visit the help centre</small>
            </div>
            <I.ArrowUpRight size={16} />
          </div>
          <div className="profile">
            <Avatar role={role} />
            <div>
              <b>{roles[role].name}</b>
              <small>{roles[role].label}</small>
            </div>
            <button>
              <I.MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </aside>
      <main>
        <header>
          <button className="hamb" onClick={() => setOpen(true)}>
            <I.Menu />
          </button>
          <div className="search">
            <I.Search size={18} />
            <input placeholder="Search anything..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="headerActions">
            <button className="iconBtn">
              <I.HelpCircle size={20} />
            </button>
            <button className="iconBtn notice">
              <I.Bell size={20} />
              <i />
            </button>
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setActive("Overview");
              }}
            >
              <option value="student">Student view</option>
              <option value="faculty">Faculty view</option>
              <option value="admin">Admin view</option>
              <option value="parent">Parent view</option>
            </select>
            <Avatar role={role} size="tiny" />
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
function Student({ toast }) {
  const [task, setTask] = useState([false, false, true]);
  useEffect(() => {
    api("/student/dashboard")
      .then((data) => setTask(data.student.tasks.map((item) => item.completed)))
      .catch(() => toast("Backend is not available yet"));
  }, []);
  const toggleTask = async (index) => {
    const next = !task[index];
    setTask(task.map((value, current) => (current === index ? next : value)));
    try {
      await api(`/student/tasks/${taskIds[index]}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: next }),
      });
      toast(next ? "Task completed and saved" : "Task moved back to your plan");
    } catch (error) {
      setTask(task);
      toast(error.message);
    }
  };
  return (
    <div className="page">
      <div className="welcome">
        <div>
          <p className="eyebrow">THURSDAY, 18 JUNE</p>
          <h1>
            Good morning, Aarav <span>✦</span>
          </h1>
          <p>
            You're building momentum. Keep going — one focused step at a time.
          </p>
        </div>
        <button
          className="primary"
          onClick={() => toast("AI Tutor is ready for your question")}
        >
          <I.Sparkles size={17} /> Ask Guruji AI
        </button>
      </div>
      <section className="grid heroGrid">
        <div className="card dna">
          <div className="cardHead">
            <div>
              <p className="eyebrow purple">YOUR ACADEMIC DNA</p>
              <h2>Growing stronger</h2>
            </div>
            <span className="pill up">
              <I.TrendingUp size={13} /> +6 this month
            </span>
          </div>
          <div className="dnaBody">
            <Ring />
            <div className="dnaText">
              <h3>You're in the top 18%</h3>
              <p>
                Your consistency is your superpower. Mastery climbed after your
                latest quiz.
              </p>
              <button className="linkBtn">
                Explore your DNA <I.ArrowRight size={15} />
              </button>
            </div>
          </div>
          <Sparkline />
          <div className="legend">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>
        </div>
        <div className="card focus">
          <p className="eyebrow orange">TODAY'S FOCUS</p>
          <div className="focusTop">
            <div className="roundIcon">
              <I.Target />
            </div>
            <div>
              <h2>3 priorities</h2>
              <p>About 1 hr 25 min</p>
            </div>
          </div>
          <div className="tasks">
            {[
              "Revise binary trees · 30 min",
              "Complete DBMS assignment · 45 min",
              "Check squad progress · 10 min",
            ].map((x, i) => (
              <label className={task[i] ? "done" : ""} key={x}>
                <input
                  type="checkbox"
                  checked={task[i]}
                  onChange={() => toggleTask(i)}
                />
                <span>{x}</span>
              </label>
            ))}
          </div>
          <button
            className="secondary"
            onClick={() => toast("Study plan opened")}
          >
            Open study plan
          </button>
        </div>
      </section>
      <section className="grid lower">
        <div>
          <div className="sectionHead">
            <div>
              <p className="eyebrow">UP NEXT</p>
              <h2>Your week at a glance</h2>
            </div>
            <button>
              View calendar <I.ArrowRight size={15} />
            </button>
          </div>
          <div className="eventList">
            {events.map((e) => (
              <div className="event" key={e.title}>
                <div className={"date " + e.color}>
                  <b>{e.day}</b>
                  <small>{e.mon}</small>
                </div>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.meta}</p>
                </div>
                <I.ChevronRight />
              </div>
            ))}
          </div>
        </div>
        <div className="card insight">
          <div className="insightIcon">
            <I.Lightbulb />
          </div>
          <p className="eyebrow purple">GURUJI'S INSIGHT</p>
          <h2>A small shift could lift your score</h2>
          <p>
            Your attendance in <b>Computer Networks</b> is at 76%. Attending the
            next two classes could take it above 80%.
          </p>
          <button className="linkBtn">
            See attendance details <I.ArrowRight size={15} />
          </button>
          <div className="quote">
            “Progress is quieter than perfection, but it travels farther.”
          </div>
        </div>
      </section>
    </div>
  );
}
function Faculty({ toast }) {
  const [present, setPresent] = useState(54);
  const saveAttendance = async () => {
    try {
      const result = await api("/faculty/attendance", {
        method: "POST",
        body: JSON.stringify({ present: Number(present) }),
      });
      toast(`Attendance saved for ${result.present} students`);
    } catch (error) {
      toast(error.message);
    }
  };
  return (
    <div className="page">
      <div className="welcome">
        <div>
          <p className="eyebrow">THURSDAY, 18 JUNE</p>
          <h1>Good morning, Dr. Meera</h1>
          <p>Two classes today and 7 submissions waiting for review.</p>
        </div>
        <button
          className="primary"
          onClick={() => toast("Question paper studio opened")}
        >
          <I.WandSparkles size={17} /> Generate question paper
        </button>
      </div>
      <div className="metrics">
        {[
          ["2", "Classes today", "10:00 AM next", I.BookOpen],
          ["7", "To be graded", "3 new today", I.FileCheck],
          ["82%", "Avg. attendance", "+2.4% this month", I.ClipboardCheck],
          ["4", "Student alerts", "Needs attention", I.BellRing],
        ].map(([v, l, s, Icon]) => (
          <div className="metric" key={l}>
            <div>
              <small>{l}</small>
              <strong>{v}</strong>
              <p>{s}</p>
            </div>
            <Icon />
          </div>
        ))}
      </div>
      <section className="grid facultyGrid">
        <div className="card">
          <div className="cardHead">
            <div>
              <p className="eyebrow purple">NEXT CLASS</p>
              <h2>Data Structures · CSE 3A</h2>
            </div>
            <span className="pill">10:00 AM</span>
          </div>
          <p>Binary Trees & Traversals · Lab 3 · 58 students</p>
          <div className="attendance">
            <div>
              <span>Marked present</span>
              <b>{present} / 58</b>
            </div>
            <input
              type="range"
              min="0"
              max="58"
              value={present}
              onChange={(e) => setPresent(e.target.value)}
            />
          </div>
          <div className="buttonRow">
            <button className="primary" onClick={saveAttendance}>
              <I.ClipboardCheck size={17} /> Take attendance
            </button>
            <button className="secondary">View roster</button>
          </div>
        </div>
        <div className="card">
          <p className="eyebrow orange">AI TEACHING ASSISTANT</p>
          <h2>Create assessments in minutes</h2>
          <p>
            Grounded in your uploaded course material and always saved as a
            draft for your review.
          </p>
          <div className="aiOption">
            <I.FileQuestion />
            <div>
              <b>Question paper</b>
              <small>Mix difficulty and question types</small>
            </div>
            <I.ChevronRight />
          </div>
          <div className="aiOption">
            <I.ScanText />
            <div>
              <b>Evaluate answers</b>
              <small>Get a score suggestion with rationale</small>
            </div>
            <I.ChevronRight />
          </div>
        </div>
      </section>
      <div className="card tableCard">
        <div className="cardHead">
          <div>
            <p className="eyebrow">GRADING QUEUE</p>
            <h2>Recent submissions</h2>
          </div>
          <button className="linkBtn">View all</button>
        </div>
        <div className="table">
          <div className="tr th">
            <span>Student</span>
            <span>Assignment</span>
            <span>Submitted</span>
            <span>Status</span>
            <span></span>
          </div>
          {[
            ["Riya Sharma", "Tree Traversal Lab", "8 min ago", "New"],
            ["Kabir Singh", "SQL Normalization", "24 min ago", "AI reviewed"],
            ["Ananya Rao", "Tree Traversal Lab", "1 hr ago", "New"],
          ].map((r) => (
            <div className="tr" key={r[0]}>
              {r.map((x, i) => (
                <span key={x}>
                  {i === 3 ? (
                    <i
                      className={"status " + (x === "New" ? "new" : "reviewed")}
                    >
                      {x}
                    </i>
                  ) : (
                    x
                  )}
                </span>
              ))}
              <button>
                <I.ArrowUpRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function Admin() {
  return (
    <div className="page">
      <div className="welcome">
        <div>
          <p className="eyebrow">COLLEGE OVERVIEW</p>
          <h1>Everything is on course</h1>
          <p>Live operational snapshot for St. Victoria College.</p>
        </div>
        <button className="primary">
          <I.UserPlus size={17} /> Add student
        </button>
      </div>
      <div className="metrics">
        {[
          ["2,840", "Active students", "+124 this term", I.GraduationCap],
          ["186", "Faculty", "92% active weekly", I.Users],
          ["81.4%", "Attendance", "+1.8% vs May", I.ClipboardCheck],
          ["74%", "Placement rate", "186 offers made", I.BriefcaseBusiness],
        ].map(([v, l, s, Icon]) => (
          <div className="metric" key={l}>
            <div>
              <small>{l}</small>
              <strong>{v}</strong>
              <p>{s}</p>
            </div>
            <Icon />
          </div>
        ))}
      </div>
      <section className="grid adminGrid">
        <div className="card chart">
          <div className="cardHead">
            <div>
              <p className="eyebrow purple">ACADEMIC HEALTH</p>
              <h2>Attendance by department</h2>
            </div>
            <span className="pill">This month</span>
          </div>
          {[
            ["Computer Science", 86],
            ["Electronics", 82],
            ["Mechanical", 76],
            ["Civil", 79],
            ["Information Tech", 88],
          ].map(([x, v]) => (
            <div className="bar" key={x}>
              <span>{x}</span>
              <div>
                <i style={{ width: v + "%" }} />
              </div>
              <b>{v}%</b>
            </div>
          ))}
        </div>
        <div className="card placement">
          <p className="eyebrow orange">PLACEMENT FUNNEL</p>
          <h2>Strong conversion this season</h2>
          {[
            ["Applications", "1,240"],
            ["Shortlisted", "684"],
            ["Interviews", "402"],
            ["Offers", "186"],
          ].map((x, i) => (
            <div
              className="funnel"
              style={{ width: 100 - i * 13 + "%" }}
              key={x[0]}
            >
              <span>{x[0]}</span>
              <b>{x[1]}</b>
            </div>
          ))}
          <p className="foot">
            <I.TrendingUp size={15} /> Offer rate is 8% above last year
          </p>
        </div>
      </section>
    </div>
  );
}
function Parent() {
  return (
    <div className="page">
      <div className="welcome">
        <div>
          <p className="eyebrow">AARAV'S WEEK</p>
          <h1>He’s making steady progress</h1>
          <p>A simple view of what matters, without the academic noise.</p>
        </div>
        <button className="primary">
          <I.MessageCircle size={17} /> Message faculty
        </button>
      </div>
      <section className="grid parentGrid">
        <div className="card child">
          <div className="childTop">
            <Avatar role="student" />
            <div>
              <h2>Aarav Mehta</h2>
              <p>B.Tech CSE · Semester 5</p>
            </div>
            <Ring value={84} small />
          </div>
          <div className="parentStats">
            <div>
              <b>82%</b>
              <span>Attendance</span>
            </div>
            <div>
              <b>8.4</b>
              <span>CGPA</span>
            </div>
            <div>
              <b>+6</b>
              <span>DNA growth</span>
            </div>
          </div>
        </div>
        <div className="card summary">
          <div className="insightIcon">
            <I.Sparkles />
          </div>
          <p className="eyebrow purple">WEEKLY AI SUMMARY</p>
          <h2>A good week, with one thing to watch</h2>
          <p>
            Aarav completed all assignments on time and improved in Data
            Structures. His Computer Networks attendance is close to the minimum
            threshold, so attending the next few classes is important.
          </p>
          <small>
            Generated Monday · Based on attendance, marks & activity
          </small>
        </div>
      </section>
      <div className="card">
        <div className="cardHead">
          <div>
            <p className="eyebrow">RECENT UPDATES</p>
            <h2>What happened this week</h2>
          </div>
          <button className="linkBtn">View full report</button>
        </div>
        <div className="updates">
          {[
            [
              I.Award,
              "Scored 18/20 in Data Structures quiz",
              "Yesterday",
              "green",
            ],
            [
              I.ClipboardCheck,
              "Attendance in Computer Networks is now 76%",
              "Tuesday",
              "orange",
            ],
            [
              I.FileCheck,
              "Submitted DBMS mini project on time",
              "Monday",
              "violet",
            ],
          ].map(([Icon, t, d, c]) => (
            <div className="update" key={t}>
              <div className={c}>
                <Icon />
              </div>
              <span>
                <b>{t}</b>
                <small>{d}</small>
              </span>
              <I.ChevronRight />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function Tutor({ toast }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Namaste Aarav! What would you like to understand today?",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const send = async (event) => {
    event.preventDefault();
    if (!draft.trim() || thinking) return;
    const content = draft.trim();
    setDraft("");
    setMessages((current) => [...current, { role: "user", content }]);
    setThinking(true);
    try {
      const reply = await api("/student/tutor", {
        method: "POST",
        body: JSON.stringify({ content }),
      });
      setMessages((current) => [...current, reply]);
    } catch (error) {
      toast(error.message);
    } finally {
      setThinking(false);
    }
  };
  return (
    <div className="page tutorPage">
      <div className="welcome">
        <div>
          <p className="eyebrow purple">GROUNDED LEARNING ASSISTANT</p>
          <h1>AI Tutor</h1>
          <p>
            Ask questions in plain language. Your conversations stay private.
          </p>
        </div>
        <span className="pill up">
          <I.Circle size={8} fill="currentColor" /> Backend connected
        </span>
      </div>
      <div className="tutorLayout">
        <aside className="card tutorTopics">
          <h2>Suggested topics</h2>
          {[
            "Explain binary trees",
            "Check my attendance",
            "Help with DBMS",
            "Make a study plan",
          ].map((topic) => (
            <button key={topic} onClick={() => setDraft(topic)}>
              <I.Sparkles size={15} />
              {topic}
            </button>
          ))}
          <div className="grounding">
            <I.ShieldCheck size={18} />
            <div>
              <b>Course-grounded</b>
              <small>Answers use your syllabus context</small>
            </div>
          </div>
        </aside>
        <section className="card chat">
          <div className="chatMessages">
            {messages.map((message, index) => (
              <div className={`bubble ${message.role}`} key={index}>
                {message.content}
              </div>
            ))}
            {thinking && (
              <div className="bubble assistant typing">
                Guruji is thinking<span>•••</span>
              </div>
            )}
          </div>
          <form className="chatForm" onSubmit={send}>
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask Guruji anything..."
            />
            <button className="primary" type="submit" disabled={thinking}>
              <I.Send size={17} />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
function Placeholder({ active, role, toast }) {
  const Icon =
    (nav[role].find((x) => x[0] === active) || [])[1] || I.LayoutDashboard;
  return (
    <div className="page placeholder">
      <div className="bigIcon">
        <Icon />
      </div>
      <p className="eyebrow purple">
        {roles[role].label.toUpperCase()} WORKSPACE
      </p>
      <h1>{active}</h1>
      <p>
        This module is connected to the shared Guruji experience. The full
        workflow is ready to be linked to the production API.
      </p>
      <button
        className="primary"
        onClick={() => toast(`${active} action completed`)}
      >
        Explore {active.toLowerCase()} <I.ArrowRight size={16} />
      </button>
    </div>
  );
}
export default function App() {
  const [role, setRole] = useState("student"),
    [active, setActive] = useState("Overview"),
    [message, setMessage] = useState("");
  const toast = (x) => {
    setMessage(x);
    setTimeout(() => setMessage(""), 2600);
  };
  const page = useMemo(
    () =>
      role === "student" && active === "AI Tutor" ? (
        <Tutor toast={toast} />
      ) : active !== "Overview" ? (
        <Placeholder active={active} role={role} toast={toast} />
      ) : role === "student" ? (
        <Student toast={toast} />
      ) : role === "faculty" ? (
        <Faculty toast={toast} />
      ) : role === "admin" ? (
        <Admin />
      ) : (
        <Parent />
      ),
    [role, active],
  );
  return (
    <Shell role={role} setRole={setRole} active={active} setActive={setActive}>
      {page}
      {message && (
        <div className="toast">
          <I.CircleCheck size={18} />
          {message}
        </div>
      )}
    </Shell>
  );
}
