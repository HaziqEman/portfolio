import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const outPdf = path.join(siteRoot, 'public', 'Haziq-Aiman-Resume.pdf');
const tempHtml = path.join(os.tmpdir(), 'haziq-public-resume.html');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Muhammad Haziq Aiman bin Bahari — Resume</title>
  <style>
    @page { size: A4; margin: 10.5mm 12.5mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Calibri, 'Segoe UI', Arial, sans-serif;
      font-size: 9.45pt;
      line-height: 1.28;
      color: #111827;
    }
    h1 {
      margin: 0;
      font-size: 17.5pt;
      font-weight: 700;
      text-align: center;
      letter-spacing: 0.4px;
      color: #0f172a;
    }
    .contact {
      margin: 3pt 0 2pt;
      text-align: center;
      font-size: 9.2pt;
      line-height: 1.36;
      color: #334155;
    }
    .contact a { color: #1d4ed8; text-decoration: none; }
    h2 {
      margin: 8.5pt 0 3.5pt;
      padding-bottom: 1.6pt;
      font-size: 10.1pt;
      font-weight: 700;
      letter-spacing: 0.55px;
      text-transform: uppercase;
      color: #0f172a;
      border-bottom: 1.2pt solid #1e293b;
    }
    p { margin: 1.5pt 0; }
    .entry { margin-top: 4.5pt; }
    .entry:first-of-type { margin-top: 2pt; }
    .row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
    }
    .role { font-weight: 700; font-size: 10pt; color: #0f172a; }
    .meta { font-size: 9.15pt; color: #475569; white-space: nowrap; }
    .sub { font-size: 9.2pt; color: #475569; font-style: italic; margin: 1pt 0 1pt; }
    .tech { font-size: 9.05pt; color: #334155; margin: 1pt 0 2.2pt; }
    .tech a { color: #1d4ed8; text-decoration: none; }
    ul { margin: 2pt 0 0 14pt; padding: 0; }
    li { margin-bottom: 2.6pt; }
    .skills p { margin: 2pt 0; font-size: 9.55pt; }
    .note {
      margin-top: 10pt;
      padding-top: 5pt;
      border-top: 0.75pt solid #cbd5e1;
      font-size: 8.8pt;
      color: #64748b;
      text-align: center;
      font-style: italic;
    }
  </style>
</head>
<body>
  <h1>MUHAMMAD HAZIQ AIMAN BIN BAHARI</h1>
  <div class="contact">
    Batu Gajah, Perak &nbsp;|&nbsp;
    <a href="mailto:aziqa252@gmail.com">aziqa252@gmail.com</a> &nbsp;|&nbsp;
    Open to roles in Kuala Lumpur &amp; Selangor<br />
    Portfolio: <a href="https://haziqaiman.vercel.app">haziqaiman.vercel.app</a> &nbsp;|&nbsp;
    GitHub: <a href="https://github.com/HaziqEman">github.com/HaziqEman</a>
  </div>

  <h2>Professional Summary</h2>
  <p>
    Computer Science (Netcentric Computing) student at UiTM (CGPA 3.82) building Laravel web apps, Flutter mobile apps,
    and practical AI tools. Certified Penetration Tester (CPT) and NASA Space Apps 2026 Bronze Award winner. Eager to
    learn new technologies, grow with experienced engineering teams, and contribute to real-world software.
  </p>

  <h2>Education</h2>
  <div class="entry">
    <div class="row">
      <span class="role">Bachelor of Computer Science (Hons.) in Netcentric Computing</span>
      <span class="meta">Sep 2025 – Present</span>
    </div>
    <p class="sub">Universiti Teknologi MARA (UiTM) &nbsp;|&nbsp; Current CGPA: 3.82</p>
  </div>
  <div class="entry">
    <div class="row">
      <span class="role">Diploma in Computer Science</span>
      <span class="meta">Oct 2022 – Mar 2025</span>
    </div>
    <p class="sub">UiTM Cawangan Perak, Kampus Tapah &nbsp;|&nbsp; CGPA: 3.60</p>
  </div>

  <h2>Technical Skills</h2>
  <div class="skills">
    <p><strong>Programming Languages:</strong> PHP, Python, C#, JavaScript, Kotlin, Java, C++, SQL, HTML, CSS</p>
    <p><strong>Frameworks &amp; Libraries:</strong> Laravel, Livewire, Flutter, .NET 8, Entity Framework Core, React, Tailwind CSS, Vite, FastAPI</p>
    <p><strong>AI &amp; Machine Learning:</strong> PyTorch, scikit-learn, Hugging Face, sentence-transformers, pandas, Gemini API, Ollama, RAG</p>
    <p><strong>Tools &amp; Databases:</strong> Git, GitLab, Docker, PostgreSQL (Neon), MySQL, SQL Server, SQLite, Postman, Swagger, Google Maps SDK</p>
    <p><strong>Languages:</strong> Malay (Native), English (Proficient)</p>
  </div>

  <h2>Work Experience</h2>
  <div class="entry">
    <div class="row">
      <span class="role">Web Developer Intern — 2en Apps Sdn. Bhd., Cyberjaya</span>
      <span class="meta">Sep 2024 – Feb 2025</span>
    </div>
    <p class="tech"><strong>Tech:</strong> C#, .NET 8, Entity Framework Core, SQL Server, Open XML SDK, Swagger, Postman, GitLab</p>
    <ul>
      <li>Generated EF Core models from SQL Server and checked keys, field types, and seed data against team standards.</li>
      <li>Built a C# Open XML tool to export Word requirement tables to Excel and flag formatting errors for analysts.</li>
      <li>Tested REST APIs in Swagger, bulk-updated GitLab tickets via Postman, and supported web dev and planning.</li>
    </ul>
  </div>

  <h2>Projects</h2>
  <div class="entry">
    <div class="row">
      <span class="role">E-Logbook System (Catat)</span>
      <span class="meta">Final Year Project</span>
    </div>
    <p class="tech"><strong>Tech:</strong> PHP, Laravel, Livewire, Flutter, Python, FastAPI, PyTorch, Gemini API &nbsp;|&nbsp; <a href="https://github.com/HaziqEman/ElogBookSystem">github.com/HaziqEman/ElogBookSystem</a></p>
    <ul>
      <li>Built a 4-role portal (Student, Lecturer, Supervisor, Admin) and Flutter app for daily logs, attendance, and review.</li>
      <li>Added real-time chat, push reminders, AI drafting, weekly summaries, and UiTM Appendix A PDF/Excel exports.</li>
      <li>Linked Laravel to a Python FastAPI service with fine-tuned models trained on 1,000 real entries to check text.</li>
    </ul>
  </div>

  <div class="entry">
    <div class="row">
      <span class="role">MindVault — AI Personal Knowledge Assistant</span>
      <span class="meta">Personal Project</span>
    </div>
    <p class="tech"><strong>Tech:</strong> Laravel, React, Python, FastAPI, Ollama, MySQL &nbsp;|&nbsp; <a href="https://github.com/HaziqEman/mindvault">github.com/HaziqEman/mindvault</a></p>
    <ul>
      <li>Built a document assistant with semantic embeddings and local Ollama Qwen Q&amp;A grounded in uploaded files (RAG).</li>
      <li>Added a knowledge graph connecting entities and topics across documents for clearer search and exploration.</li>
    </ul>
  </div>

  <div class="entry">
    <div class="row">
      <span class="role">Hazard Reporter</span>
      <span class="meta">Group Project</span>
    </div>
    <p class="tech"><strong>Tech:</strong> Kotlin (MVVM), Laravel 12, Google Maps SDK, Geocoding API &nbsp;|&nbsp; <a href="https://github.com/HaziqEman/HazardApp">github.com/HaziqEman/HazardApp</a></p>
    <ul>
      <li>Built a team Android app for reporting hazards with GPS pins, paired with a Laravel admin map dashboard.</li>
    </ul>
  </div>

  <h2>Hackathons &amp; Awards</h2>
  <div class="entry">
    <div class="row">
      <span class="role">A.R.E.S. Tactical EVA Navigator — NASA Space Apps 2026 (Bronze Award)</span>
      <span class="meta">Nov 2026</span>
    </div>
    <p class="tech"><strong>Tech:</strong> React, Vite, Tailwind CSS, Leaflet, Python, Vercel &nbsp;|&nbsp; <a href="https://github.com/Ac-Ey/mars_bar">github.com/Ac-Ey/mars_bar</a> &nbsp;|&nbsp; <a href="https://mars-bar.vercel.app">mars-bar.vercel.app</a></p>
    <ul>
      <li>Built a Mars spacewalk safety planner using USGS terrain slope data, A* safe-route finding, and oxygen tracking.</li>
    </ul>
  </div>

  <h2>Certifications</h2>
  <ul>
    <li><strong>Certified Penetration Tester (CPT)</strong> — CyberSecurity Malaysia (Global ACE), No. GAS-CPT-480 (Apr 2026 – Apr 2029)</li>
    <li><strong>Krifth Hackathon 2026 (Participation)</strong> — Team Lobster Snipers, No. KRF-HK26-84046 (Oct – Nov 2026)</li>
    <li><strong>Introduction to IoT and Digital Transformation</strong> — Cisco Networking Academy, UiTM Perlis (Feb 2026)</li>
    <li><strong>CCNA: Introduction to Networks</strong> — Cisco Networking Academy, UiTM Perlis (Oct 2025)</li>
  </ul>

  <div class="note">Phone number, certificate originals, and academic references available upon direct request.</div>
</body>
</html>`;

fs.writeFileSync(tempHtml, html, 'utf8');
const fileUrl = `file:///${tempHtml.replace(/\\/g, '/')}`;

try {
  execFileSync(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${outPdf}`,
      fileUrl,
    ],
    { stdio: 'inherit' },
  );
  console.log(`Generated public resume PDF: ${outPdf} (${fs.statSync(outPdf).size} bytes)`);
} finally {
  if (fs.existsSync(tempHtml)) {
    fs.unlinkSync(tempHtml);
  }
}
