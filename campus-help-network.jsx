import { useState, useEffect } from "react";

const CATEGORIES = [
  { id: "mental", label: "Mental Health", emoji: "🧠", color: "#a78bfa", bg: "#1e1b4b" },
  { id: "stress", label: "Stress / Burnout", emoji: "🔥", color: "#fb923c", bg: "#1c1107" },
  { id: "housing", label: "Housing", emoji: "🏠", color: "#34d399", bg: "#052e16" },
  { id: "money", label: "Money / Finance", emoji: "💸", color: "#facc15", bg: "#1c1a05" },
  { id: "social", label: "Loneliness / Social", emoji: "🤝", color: "#60a5fa", bg: "#0c1a2e" },
  { id: "academic", label: "Academic Pressure", emoji: "📚", color: "#f472b6", bg: "#1f0a14" },
];

const RESOURCES = {
  mental: [
    { name: "Campus Counseling Center", detail: "Free sessions, same-day crisis slots", link: "#" },
    { name: "Crisis Text Line", detail: "Text HOME to 741741 — 24/7", link: "#" },
    { name: "Student Wellness Portal", detail: "Guided meditations & self-help tools", link: "#" },
  ],
  stress: [
    { name: "Academic Success Center", detail: "Time management workshops", link: "#" },
    { name: "Mindfulness Studio", detail: "Drop-in sessions Mon–Fri 12pm", link: "#" },
    { name: "Peer Tutoring Network", detail: "Free subject-specific help", link: "#" },
  ],
  housing: [
    { name: "Student Housing Office", detail: "Emergency housing requests", link: "#" },
    { name: "Off-Campus Living Help", detail: "Lease reviews & tenant rights", link: "#" },
    { name: "Emergency Fund", detail: "One-time grants up to $500", link: "#" },
  ],
  money: [
    { name: "Financial Aid Office", detail: "Emergency loans & grants", link: "#" },
    { name: "Food Pantry (Campus)", detail: "No questions asked, free groceries", link: "#" },
    { name: "Student Employment Hub", detail: "On-campus jobs posted daily", link: "#" },
  ],
  social: [
    { name: "Student Clubs Directory", detail: "300+ clubs — find your people", link: "#" },
    { name: "Peer Connection Program", detail: "Matched 1-on-1 with a buddy", link: "#" },
    { name: "International Student Office", detail: "Community events & support", link: "#" },
  ],
  academic: [
    { name: "Writing Center", detail: "Free essay & report feedback", link: "#" },
    { name: "Office Hours Finder", detail: "Professor availability tracker", link: "#" },
    { name: "Study Groups Board", detail: "Find or start a study group", link: "#" },
  ],
};

const SEED_POSTS = [
  { id: 1, category: "stress", text: "Finals are in 2 weeks and I haven't started studying. I feel completely frozen and don't know where to begin.", time: "2h ago", replies: 3, helped: 12 },
  { id: 2, category: "housing", text: "My landlord is threatening to evict me for no reason. I don't know my rights as a student tenant.", time: "5h ago", replies: 7, helped: 8 },
  { id: 3, category: "mental", text: "I've been feeling really low lately and find it hard to get out of bed. Not sure if I should talk to someone.", time: "1d ago", replies: 11, helped: 34 },
  { id: 4, category: "money", text: "I ran out of meal plan credits and can't afford groceries until next week. Is there anywhere on campus I can get food?", time: "3h ago", replies: 5, helped: 19 },
  { id: 5, category: "social", text: "I transferred this semester and don't know anyone. Eating alone every day is getting really hard.", time: "6h ago", replies: 9, helped: 27 },
];

let nextId = 6;

export default function App() {
  const [view, setView] = useState("feed"); // feed | post | resources | volunteer
  const [posts, setPosts] = useState(SEED_POSTS);
  const [activePost, setActivePost] = useState(null);
  const [filterCat, setFilterCat] = useState("all");
  const [form, setForm] = useState({ text: "", category: "" });
  const [submitted, setSubmitted] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replies, setReplies] = useState({
    1: [{ id: 1, text: "I've been there. Try the Pomodoro technique — 25 min focused blocks. Start with just ONE subject.", volunteer: true, time: "1h ago" }],
    2: [{ id: 1, text: "The campus legal clinic offers free consultations! They helped me in a similar situation.", volunteer: true, time: "4h ago" }],
    3: [{ id: 1, text: "It takes courage to share this. The counseling center has same-day crisis appointments — you don't need to feel ready, just show up.", volunteer: true, time: "20h ago" }],
    4: [{ id: 1, text: "There's a food pantry in the Student Union basement, no sign-up needed. Open 9am–5pm weekdays.", volunteer: true, time: "2h ago" }],
    5: [{ id: 1, text: "I transferred too last year. DM me (anonymously here) and I'll show you around!", volunteer: true, time: "5h ago" }],
  });
  const [helped, setHelped] = useState({});

  const cat = (id) => CATEGORIES.find(c => c.id === id) || CATEGORIES[0];

  const submitPost = () => {
    if (!form.text.trim() || !form.category) return;
    const newPost = { id: nextId++, category: form.category, text: form.text, time: "just now", replies: 0, helped: 0 };
    setPosts(p => [newPost, ...p]);
    setForm({ text: "", category: "" });
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setView("feed"); }, 2200);
  };

  const submitReply = (postId) => {
    if (!replyText.trim()) return;
    const r = { id: Date.now(), text: replyText, volunteer: false, time: "just now" };
    setReplies(prev => ({ ...prev, [postId]: [...(prev[postId] || []), r] }));
    setPosts(p => p.map(post => post.id === postId ? { ...post, replies: post.replies + 1 } : post));
    setReplyText("");
  };

  const markHelped = (postId) => {
    if (helped[postId]) return;
    setHelped(h => ({ ...h, [postId]: true }));
    setPosts(p => p.map(post => post.id === postId ? { ...post, helped: post.helped + 1 } : post));
  };

  const filtered = filterCat === "all" ? posts : posts.filter(p => p.category === filterCat);

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", minHeight: "100vh", background: "#0a0b0f", color: "#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Literata:ital,wght@0,400;0,600;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0a0b0f; } ::-webkit-scrollbar-thumb { background: #2d3748; border-radius: 3px; }
        textarea, input { font-family: 'Nunito', sans-serif; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
        @keyframes pop { 0% { transform:scale(1); } 50% { transform:scale(1.15); } 100% { transform:scale(1); } }
        .post-card { animation: fadeUp 0.4s ease both; }
        .fade-in { animation: fadeUp 0.5s ease both; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#0e1015", borderBottom: "1px solid #1e2433", padding: "0 20px", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#6366f1,#a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🌱</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: "-0.02em", color: "#f1f5f9" }}>SafeSpace</div>
              <div style={{ fontSize: 10, color: "#64748b", letterSpacing: "0.05em" }}>CAMPUS HELP NETWORK</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {[["feed","Feed","🏠"],["post","Share","✏️"],["resources","Resources","📋"],["volunteer","Volunteer","🤝"]].map(([v,label,ico]) => (
              <button key={v} onClick={() => setView(v)} style={{ padding: "6px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "Nunito", background: view === v ? "#1e2433" : "transparent", color: view === v ? "#a78bfa" : "#64748b", transition: "all 0.15s" }}>
                <span style={{ marginRight: 4 }}>{ico}</span>{label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "28px 20px 80px" }}>

        {/* FEED */}
        {view === "feed" && (
          <div className="fade-in">
            <div style={{ marginBottom: 24 }}>
              <h1 style={{ fontFamily: "Literata", fontSize: 26, fontWeight: 600, color: "#f1f5f9", marginBottom: 6 }}>You're not alone here.</h1>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>Everything is anonymous. Read, respond, or just know others feel the same way.</p>
            </div>

            {/* Category filter */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
              <button onClick={() => setFilterCat("all")} style={{ padding: "6px 14px", borderRadius: 99, border: `1px solid ${filterCat === "all" ? "#a78bfa" : "#1e2433"}`, background: filterCat === "all" ? "#1e1b4b" : "transparent", color: filterCat === "all" ? "#a78bfa" : "#64748b", fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer" }}>All</button>
              {CATEGORIES.map(c => (
                <button key={c.id} onClick={() => setFilterCat(c.id)} style={{ padding: "6px 14px", borderRadius: 99, border: `1px solid ${filterCat === c.id ? c.color : "#1e2433"}`, background: filterCat === c.id ? c.bg : "transparent", color: filterCat === c.id ? c.color : "#64748b", fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer", transition: "all 0.15s" }}>
                  {c.emoji} {c.label}
                </button>
              ))}
            </div>

            {/* Posts */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {filtered.map((post, i) => {
                const c = cat(post.category);
                const isOpen = activePost === post.id;
                const postReplies = replies[post.id] || [];
                return (
                  <div key={post.id} className="post-card" style={{ animationDelay: `${i * 0.05}s`, background: "#0e1015", border: `1px solid ${isOpen ? c.color + "44" : "#1e2433"}`, borderRadius: 14, overflow: "hidden", transition: "border-color 0.2s" }}>
                    <div style={{ padding: "18px 20px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                        <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 99, background: c.bg, color: c.color, fontWeight: 700, letterSpacing: "0.05em" }}>{c.emoji} {c.label}</span>
                        <span style={{ fontSize: 11, color: "#475569" }}>{post.time}</span>
                      </div>
                      <p style={{ fontFamily: "Literata", fontSize: 15, lineHeight: 1.7, color: "#cbd5e1", marginBottom: 16 }}>{post.text}</p>
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <button onClick={() => setActivePost(isOpen ? null : post.id)} style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid #1e2433", background: "transparent", color: "#94a3b8", fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer" }}>
                          💬 {post.replies + postReplies.filter(r=>!SEED_POSTS.find(s=>s.id===post.id) || r.id !== 1).length} replies
                        </button>
                        <button onClick={() => markHelped(post.id)} style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${helped[post.id] ? "#34d399" : "#1e2433"}`, background: helped[post.id] ? "#052e16" : "transparent", color: helped[post.id] ? "#34d399" : "#94a3b8", fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer", transition: "all 0.2s", animation: helped[post.id] ? "pop 0.3s ease" : "none" }}>
                          💚 {post.helped} helped
                        </button>
                        <button onClick={() => { setView("resources"); setFilterCat(post.category); }} style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 8, border: "1px solid #1e2433", background: "transparent", color: c.color, fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer" }}>
                          Resources →
                        </button>
                      </div>
                    </div>

                    {/* Expanded replies */}
                    {isOpen && (
                      <div style={{ borderTop: "1px solid #1e2433", background: "#0a0b0f", padding: "16px 20px", animation: "fadeUp 0.3s ease" }}>
                        {postReplies.map(r => (
                          <div key={r.id} style={{ marginBottom: 12, display: "flex", gap: 10 }}>
                            <div style={{ width: 28, height: 28, borderRadius: 99, background: r.volunteer ? "#1e1b4b" : "#1e2433", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>{r.volunteer ? "🤝" : "👤"}</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 11, color: r.volunteer ? "#a78bfa" : "#64748b", marginBottom: 3, fontWeight: 700 }}>{r.volunteer ? "Peer Volunteer" : "Anonymous"} · {r.time}</div>
                              <div style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.6 }}>{r.text}</div>
                            </div>
                          </div>
                        ))}
                        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                          <input value={replyText} onChange={e => setReplyText(e.target.value)} onKeyDown={e => e.key === "Enter" && submitReply(post.id)} placeholder="Reply anonymously..." style={{ flex: 1, padding: "10px 14px", borderRadius: 8, border: "1px solid #1e2433", background: "#0e1015", color: "#e2e8f0", fontSize: 13 }} />
                          <button onClick={() => submitReply(post.id)} style={{ padding: "10px 18px", borderRadius: 8, background: "#1e1b4b", border: "none", color: "#a78bfa", fontWeight: 700, fontFamily: "Nunito", fontSize: 13, cursor: "pointer" }}>Send</button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* POST */}
        {view === "post" && (
          <div className="fade-in">
            {submitted ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🌱</div>
                <h2 style={{ fontFamily: "Literata", fontSize: 22, color: "#f1f5f9", marginBottom: 8 }}>Your post is up.</h2>
                <p style={{ color: "#64748b", fontSize: 14 }}>Completely anonymous. The community has your back.</p>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: 28 }}>
                  <h1 style={{ fontFamily: "Literata", fontSize: 26, fontWeight: 600, color: "#f1f5f9", marginBottom: 6 }}>Share what's going on.</h1>
                  <p style={{ fontSize: 13, color: "#64748b" }}>No name. No email. Just your words.</p>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: 10 }}>WHAT'S THIS ABOUT?</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {CATEGORIES.map(c => (
                      <button key={c.id} onClick={() => setForm(f => ({ ...f, category: c.id }))} style={{ padding: "8px 16px", borderRadius: 10, border: `1.5px solid ${form.category === c.id ? c.color : "#1e2433"}`, background: form.category === c.id ? c.bg : "transparent", color: form.category === c.id ? c.color : "#64748b", fontSize: 13, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer", transition: "all 0.15s" }}>
                        {c.emoji} {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea value={form.text} onChange={e => setForm(f => ({ ...f, text: e.target.value }))} placeholder="What's on your mind? The more you share, the better we can match you with help..." rows={6} style={{ width: "100%", padding: "16px", borderRadius: 12, border: "1px solid #1e2433", background: "#0e1015", color: "#e2e8f0", fontSize: 14, lineHeight: 1.7, resize: "vertical", marginBottom: 16, outline: "none" }} />

                <div style={{ background: "#0e1015", border: "1px solid #1e2433", borderRadius: 10, padding: "14px 16px", marginBottom: 20, display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 18 }}>🔒</span>
                  <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>Your post is completely anonymous. No account needed. We never collect your name, email, or device info.</p>
                </div>

                <button onClick={submitPost} disabled={!form.text.trim() || !form.category} style={{ width: "100%", padding: "16px", borderRadius: 12, border: "none", background: form.text.trim() && form.category ? "linear-gradient(135deg,#4f46e5,#7c3aed)" : "#1e2433", color: form.text.trim() && form.category ? "#fff" : "#475569", fontWeight: 800, fontSize: 15, fontFamily: "Nunito", cursor: form.text.trim() && form.category ? "pointer" : "not-allowed", transition: "all 0.2s" }}>
                  Post Anonymously →
                </button>
              </>
            )}
          </div>
        )}

        {/* RESOURCES */}
        {view === "resources" && (
          <div className="fade-in">
            <div style={{ marginBottom: 24 }}>
              <h1 style={{ fontFamily: "Literata", fontSize: 26, fontWeight: 600, color: "#f1f5f9", marginBottom: 6 }}>Campus Resources</h1>
              <p style={{ fontSize: 13, color: "#64748b" }}>Filter by what you need. All free for enrolled students.</p>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
              <button onClick={() => setFilterCat("all")} style={{ padding: "6px 14px", borderRadius: 99, border: `1px solid ${filterCat === "all" ? "#a78bfa" : "#1e2433"}`, background: filterCat === "all" ? "#1e1b4b" : "transparent", color: filterCat === "all" ? "#a78bfa" : "#64748b", fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer" }}>All</button>
              {CATEGORIES.map(c => (
                <button key={c.id} onClick={() => setFilterCat(c.id)} style={{ padding: "6px 14px", borderRadius: 99, border: `1px solid ${filterCat === c.id ? c.color : "#1e2433"}`, background: filterCat === c.id ? c.bg : "transparent", color: filterCat === c.id ? c.color : "#64748b", fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer" }}>
                  {c.emoji} {c.label}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {(filterCat === "all" ? CATEGORIES : CATEGORIES.filter(c => c.id === filterCat)).map(c => (
                <div key={c.id}>
                  {filterCat === "all" && <div style={{ fontSize: 12, fontWeight: 700, color: c.color, letterSpacing: "0.1em", marginBottom: 8, marginTop: 8 }}>{c.emoji} {c.label.toUpperCase()}</div>}
                  {RESOURCES[c.id].map((r, i) => (
                    <div key={i} style={{ background: "#0e1015", border: "1px solid #1e2433", borderRadius: 12, padding: "16px 18px", marginBottom: 8, display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{c.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: "#f1f5f9", marginBottom: 2 }}>{r.name}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{r.detail}</div>
                      </div>
                      <button style={{ padding: "8px 14px", borderRadius: 8, border: `1px solid ${c.color}44`, background: c.bg, color: c.color, fontSize: 12, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer", whiteSpace: "nowrap" }}>Visit →</button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VOLUNTEER */}
        {view === "volunteer" && (
          <div className="fade-in">
            <div style={{ marginBottom: 28 }}>
              <h1 style={{ fontFamily: "Literata", fontSize: 26, fontWeight: 600, color: "#f1f5f9", marginBottom: 6 }}>Volunteer to Help</h1>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>You've been through it too. Your experience could be exactly what someone needs to hear right now.</p>
            </div>

            <div style={{ background: "linear-gradient(135deg,#1e1b4b,#0f172a)", border: "1px solid #312e81", borderRadius: 14, padding: "24px", marginBottom: 24 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🤝</div>
              <h2 style={{ fontFamily: "Literata", fontSize: 18, color: "#f1f5f9", marginBottom: 8 }}>Peer volunteers make the biggest difference.</h2>
              <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>Students who've navigated mental health struggles, housing issues, financial stress, or loneliness are matched with posts in their area — to reply with empathy, not advice scripts.</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {[["🔒","Fully anonymous","Your identity is never shared with anyone"], ["⏰","Your schedule","Reply when you have time — no commitments"], ["🎓","Counts as service hours","Get verified credit for your university record"], ["💬","Training provided","Short 20-min guide on how to respond with care"]].map(([ico, title, desc]) => (
                <div key={title} style={{ background: "#0e1015", border: "1px solid #1e2433", borderRadius: 12, padding: "16px 18px", display: "flex", gap: 14, alignItems: "center" }}>
                  <span style={{ fontSize: 22 }}>{ico}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#f1f5f9" }}>{title}</div>
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: 10 }}>I CAN HELP WITH…</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {CATEGORIES.map(c => (
                  <button key={c.id} style={{ padding: "8px 16px", borderRadius: 10, border: `1px solid #1e2433`, background: "transparent", color: "#64748b", fontSize: 13, fontWeight: 700, fontFamily: "Nunito", cursor: "pointer" }} onClick={e => { e.target.style.border = `1.5px solid ${c.color}`; e.target.style.background = c.bg; e.target.style.color = c.color; }}>
                    {c.emoji} {c.label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => alert("Volunteer signup flow — connect to your backend here!")} style={{ width: "100%", padding: "16px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#4f46e5,#7c3aed)", color: "#fff", fontWeight: 800, fontSize: 15, fontFamily: "Nunito", cursor: "pointer" }}>
              Sign Up as a Volunteer →
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
