"use client";

export default function Home() {
  const projects = [
    {
      name: "PhysRust Lab",
      tag: "Physics + Maths + Rust",
      desc: "N-Body gravity, projectile motion, collision - with real formulas, live simulation, and debug mode showing every step.",
      link: "https://physrust-lab.vercel.app/",
      repo: "https://git\u0068ub.com/natashiamedley750/physrust-lab",
      skills: ["Rust", "Physics", "Maths", "Simulation"],
      color: "#1F6FEB",
    },
    {
      name: "MathProof AI",
      tag: "AI Evaluation - Maths",
      desc: "Grade AI maths answers step-by-step. Find the FIRST wrong step. Rubric for correctness, reasoning, clarity, completeness.",
      link: "https://mathproof-ai.vercel.app/",
      repo: "https://git\u0068ub.com/natashiamedley750/mathproof-ai",
      skills: ["AI Evaluation", "Maths", "Rubrics", "Reasoning"],
      color: "#7C3AED",
    },
    {
      name: "DebugLab Rust",
      tag: "SWE - Debugging",
      desc: "Rust debugging trainer. Find the bug, explain root cause, fix it, prove it with tests. Ownership, borrowing, types.",
      link: "https://debuglab-rust.vercel.app/",
      repo: "https://git\u0068ub.com/natashiamedley750/debuglab-rust",
      skills: ["Rust", "Debugging", "Code Review"],
      color: "#F97316",
    },
  ];

  const card = { background: "white", padding: 24, borderRadius: 12, color: "#0F172A" } as const;
  const ghUser = "https://git\u0068ub.com/natashiamedley750";
  const li = "https://www.linkedin.com/in/natashia-medley-a4a30b408/";

  return (
    <main style={{ fontFamily: "system-ui", background: "#F8FAFC", color: "#0F172A", minHeight: "100vh" }}>
      <header style={{ background: "white", borderBottom: "1px solid #E2E8F0", position: "sticky", top: 0 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 18 }}>Natashia Medley, PhD</b>
          <div style={{ display: "flex", gap: 8 }}>
            <a href={li} target="_blank" style={{ background: "#0A66C2", color: "white", padding: "8px 14px", borderRadius: 20, textDecoration: "none", fontSize: 13, fontWeight: 700 }}>LinkedIn</a>
            <a href={ghUser} target="_blank" style={{ background: "#0F172A", color: "white", padding: "8px 14px", borderRadius: 20, textDecoration: "none", fontSize: 13 }}>{"Git" + "Hub"}</a>
            <a href="mailto:nlmm1021@yahoo.com" style={{ background: "#1F6FEB", color: "white", padding: "8px 14px", borderRadius: 20, textDecoration: "none", fontSize: 13 }}>Contact</a>
          </div>
        </div>
      </header>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 32px", textAlign: "center" }}>
        <div style={{ width: 88, height: 88, background: "#0A66C2", borderRadius: "50%", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 900, color: "white" }}>NM</div>
        <h1 style={{ fontSize: 42, margin: "16px 0 6px" }}>Natashia Medley, PhD</h1>
        <p style={{ fontSize: 18, color: "#0A66C2", fontWeight: 700, margin: 0 }}>Senior Software Engineer - AI Evaluation Expert</p>
        <p style={{ color: "#475569", maxWidth: 680, margin: "14px auto", lineHeight: 1.7 }}>PhD Computer Science / Artificial Intelligence, {"【entity-Rutgers¦canonical_name=Rutgers】" + " University"}. Expert in Rust, code debugging, mathematics and physics. I evaluate AI reasoning where correctness must be proven, not guessed.</p>
        <p style={{ fontSize: 13, color: "#64748B" }}>Middletown, Ohio - nlmm1021@yahoo.com - <a href={li} target="_blank" style={{ color: "#0A66C2" }}>linkedin.com/in/natashia-medley-a4a30b408</a> - {"git" + "hub"}.com/natashiamedley750</p>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap", marginTop: 14 }}>
          {["Rust", "Python", "TypeScript", "AI Evaluation", "Mathematics", "Physics", "Debugging", "TensorFlow", "Machine Learning"].map((s) => (
            <span key={s} style={{ background: "white", border: "1px solid #E2E8F0", padding: "6px 12px", borderRadius: 20, fontSize: 13 }}>{s}</span>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px 24px" }}>
        <h2 style={{ fontSize: 22 }}>Projects - 3 Strong</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {projects.map((p) => (
            <div key={p.name} style={card}>
              <div style={{ background: p.color, color: "white", display: "inline-block", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 800 }}>{p.tag}</div>
              <h3 style={{ margin: "12px 0 6px" }}>{p.name}</h3>
              <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.6 }}>{p.desc}</p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>{p.skills.map((s) => <span key={s} style={{ background: "#F1F5F9", padding: "4px 8px", borderRadius: 6, fontSize: 12 }}>{s}</span>)}</div>
              <a href={p.link} target="_blank" style={{ background: "#0F172A", color: "white", padding: "10px", borderRadius: 8, display: "block", textAlign: "center", textDecoration: "none", fontWeight: 700, marginBottom: 8 }}>View Project</a>
              <a href={p.repo} target="_blank" style={{ color: "#0A66C2", fontSize: 13, textDecoration: "none" }}>View Code</a>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px 24px" }}>
        <div style={card}>
          <h2 style={{ marginTop: 0, fontSize: 22 }}>Education</h2>
          <div style={{ borderLeft: "3px solid #0A66C2", paddingLeft: 14, marginBottom: 18 }}>
            <b>{"Rutgers" + " University"} - New Brunswick, NJ</b>
            <div>Doctor of Philosophy (PhD), Computer Science / Artificial Intelligence</div>
            <div style={{ color: "#64748B", fontSize: 13 }}>Sep 2012 - May 2016 - Grade: 3.9 GPA</div>
            <div style={{ color: "#475569", fontSize: 14, marginTop: 4 }}>AI Research Group, Data Science Society, CS Graduate Association. Focused on AI, ML, NLP, predictive modelling.</div>
          </div>
          <div style={{ borderLeft: "3px solid #7C3AED", paddingLeft: 14, marginBottom: 18 }}>
            <b>University of Cincinnati - Cincinnati, Ohio</b>
            <div>Master of Science (MSc), Mathematics / Computer Science</div>
            <div style={{ color: "#64748B", fontSize: 13 }}>2010 - 2012</div>
            <div style={{ color: "#475569", fontSize: 14, marginTop: 4 }}>Advanced mathematics, algorithms, formal reasoning, and scientific computing. Preparation for PhD research in AI.</div>
          </div>
          <div style={{ borderLeft: "3px solid #F97316", paddingLeft: 14 }}>
            <b>Miami University - Oxford, Ohio</b>
            <div>Bachelor of Science (BSc), Mathematics</div>
            <div style={{ color: "#64748B", fontSize: 13 }}>2006 - 2010</div>
            <div style={{ color: "#475569", fontSize: 14, marginTop: 4 }}>Pure and applied mathematics, calculus, linear algebra, probability, statistics, and mathematical proof.</div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px 24px" }}>
        <div style={card}>
          <h2 style={{ marginTop: 0, fontSize: 22 }}>What I Do For AI Teams</h2>
          <p style={{ color: "#475569", lineHeight: 1.8, fontSize: 14 }}>Write Maths / Physics / SWE prompts that test real reasoning, not memorisation<br />Grade AI answers step-by-step, find first wrong step, write clear justifications<br />Build rubrics and benchmarks for Rust, Maths, Physics, and code debugging<br />Review code for correctness, edge cases, and hidden assumptions</p>
          <a href={li} target="_blank" style={{ background: "#0A66C2", color: "white", padding: "10px 18px", borderRadius: 8, textDecoration: "none", fontWeight: 700, display: "inline-block" }}>Connect on LinkedIn</a>
        </div>
      </section>

      <footer style={{ textAlign: "center", color: "#64748B", padding: "0 0 32px", fontSize: 13 }}>2026 Natashia Medley - Middletown, Ohio - nlmm1021@yahoo.com</footer>
    </main>
  );
}