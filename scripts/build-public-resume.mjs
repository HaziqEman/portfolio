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
    @page { size: A4; margin: 9mm 12mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 8.45pt;
      line-height: 1.26;
      color: #111827;
    }
    h1 {
      margin: 0;
      font-size: 14.5pt;
      font-weight: 700;
      text-align: center;
      letter-spacing: 0.2px;
    }
    .contact {
      margin: 2px 0 5px;
      text-align: center;
      font-size: 8.2pt;
      color: #374151;
    }
    .contact a { color: #1d4ed8; text-decoration: none; }
    h2 {
      margin: 7px 0 3px;
      padding-bottom: 1.5px;
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.35px;
      text-transform: uppercase;
      border-bottom: 1.1px solid #111827;
    }
    p { margin: 1.5px 0; }
    .row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      margin-top: 3.5px;
    }
    .role { font-weight: 700; font-size: 8.7pt; }
    .meta { font-size: 8.1pt; color: #374151; white-space: nowrap; }
    .sub { font-size: 8.1pt; color: #374151; font-style: italic; margin: 0.5px 0 1.5px; }
    .tech { font-size: 8pt; color: #1f2937; margin: 0.5px 0 1.5px; }
    .tech b { font-weight: 700; }
    .tech a { color: #1d4ed8; text-decoration: none; }
    ul { margin: 1.5px 0 2.5px 15px; padding: 0; }
    li { margin-bottom: 1.2px; }
    .skills p { margin: 1.2px 0; font-size: 8.25pt; }
    .note {
      margin-top: 7px;
      padding-top: 4px;
      border-top: 0.8px solid #d1d5db;
      font-size: 7.8pt;
      color: #4b5563;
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
    <a href="https://haziqaiman.vercel.app">haziqaiman.vercel.app</a> &nbsp;|&nbsp;
    <a href="https://github.com/HaziqEman">github.com/HaziqEman</a><br />
    Open to roles in Kuala Lumpur &amp; Selangor
  </div>

  <h2>Professional Summary</h2>
  <p>
    Computer Science (Netcentric Computing) student at UiTM (CGPA 3.82) with hands-on experience in Laravel web
    development, Flutter mobile apps, and Python-based AI services. Certified Penetration Tester (CPT) and NASA Space
    Apps Challenge 2026 Bronze Award winner. Continuously deepening applied AI skills (RAG, transformer fine-tuning,
    and LLM integration) and seeking software engineering opportunities.
  </p>

  <h2>Education</h2>
  <div class="row">
    <span class="role">Bachelor of Computer Science (Hons.) in Netcentric Computing</span>
    <span class="meta">Sep 2025 – Present</span>
  </div>
  <p class="sub">Universiti Teknologi MARA (UiTM) &nbsp;|&nbsp; Current CGPA: 3.82</p>

  <div class="row">
    <span class="role">Diploma in Computer Science</span>
    <span class="meta">Oct 2022 – Mar 2025</span>
  </div>
  <p class="sub">UiTM Cawangan Perak, Kampus Tapah &nbsp;|&nbsp; CGPA: 3.60</p>

  <h2>Technical Skills</h2>
  <div class="skills">
    <p><b>Programming Languages:</b> PHP, Python, C#, JavaScript, Kotlin, Java, C++, SQL, HTML, CSS</p>
    <p><b>Frameworks &amp; Libraries:</b> Laravel, Livewire, Flutter, .NET 8, Entity Framework Core, React, Tailwind CSS, Vite, FastAPI</p>
    <p><b>AI / Machine Learning:</b> PyTorch, scikit-learn, Hugging Face, sentence-transformers, pandas, Gemini API, Ollama, RAG</p>
    <p><b>Tools &amp; Databases:</b> Git, GitLab, Docker, PostgreSQL (Neon), MySQL, SQL Server, SQLite, Postman, Swagger, Google Maps SDK</p>
    <p><b>Languages:</b> Malay (Native), English (Proficient)</p>
  </div>

  <h2>Work Experience</h2>
  <div class="row">
    <span class="role">Web Developer Intern — 2en Apps Sdn. Bhd., Cyberjaya</span>
    <span class="meta">Sep 2024 – Feb 2025</span>
  </div>
  <p class="tech"><b>Tech:</b> C#, .NET 8, Entity Framework Core, SQL Server, Open XML SDK, Swagger, Postman, GitLab</p>
  <ul>
    <li>Generated data models from an existing SQL Server database using EF Core Power Tools, adapted them to company standards, and validated keys, data types, and seed data.</li>
    <li>Developed a C# tool with the Open XML SDK to extract Business Requirement Specification tables from Word into Excel and reported formatting errors to Business Analysts.</li>
    <li>Tested APIs with Swagger, bulk-updated GitLab issues using Postman, and assisted with website development, system design, and scheduling.</li>
  </ul>

  <h2>Projects</h2>
  <div class="row">
    <span class="role">E-Logbook System with AI-Assisted Writing and Reminders (Catat)</span>
    <span class="meta">Final Year Project</span>
  </div>
  <p class="tech"><b>Tech:</b> PHP, Laravel, Livewire, Flutter, Tailwind CSS, Python, FastAPI, PyTorch, Gemini API &nbsp;|&nbsp; <a href="https://github.com/HaziqEman/ElogBookSystem">github.com/HaziqEman/ElogBookSystem</a></p>
  <ul>
    <li>Built a four-role internship platform (Student, Lecturer, Supervisor, Admin) covering activity records, attendance, calendar, attachments, and supervisor verification.</li>
    <li>Implemented real-time chat, Web Push reminders, AI drafting, weekly summaries, and formatted UiTM Appendix A PDF/Excel exports alongside a Flutter mobile app.</li>
    <li>Built a Python text-checking service integrated with Laravel using hybrid and fine-tuned multilingual transformers trained on 1,000 real logbook entries.</li>
  </ul>

  <div class="row">
    <span class="role">MindVault — AI Personal Knowledge Assistant</span>
    <span class="meta">Personal AI Project</span>
  </div>
  <p class="tech"><b>Tech:</b> Laravel, React, Python, FastAPI, Sentence Transformers, Ollama, MySQL &nbsp;|&nbsp; <a href="https://github.com/HaziqEman/mindvault">github.com/HaziqEman/mindvault</a></p>
  <ul>
    <li>Developed an AI document assistant that processes uploads, generates semantic embeddings, and enables context-aware question answering.</li>
    <li>Integrated a locally hosted Qwen model via Ollama with a Retrieval-Augmented Generation (RAG) pipeline grounded in uploaded documents.</li>
    <li>Built a knowledge graph linking entities, concepts, and relationships across documents for visual exploration and graph-enhanced retrieval.</li>
  </ul>

  <div class="row">
    <span class="role">Hazard Reporter</span>
    <span class="meta">Group Project</span>
  </div>
  <p class="tech"><b>Tech:</b> Kotlin (MVVM), Laravel 12, Google Maps SDK, Geocoding API &nbsp;|&nbsp; <a href="https://github.com/HaziqEman/HazardApp">github.com/HaziqEman/HazardApp</a></p>
  <ul>
    <li>Built in a team: a hazard reporting Android app paired with a Laravel admin dashboard and map-based incident locations.</li>
  </ul>

  <h2>Hackathons &amp; Awards</h2>
  <div class="row">
    <span class="role">A.R.E.S. Tactical EVA Navigator — NASA Space Apps Challenge 2026 (Bronze Award)</span>
    <span class="meta">14 – 15 Nov 2026</span>
  </div>
  <p class="tech"><b>Tech:</b> React, Vite, Tailwind CSS, JavaScript, Leaflet, Python, Vercel &nbsp;|&nbsp; <a href="https://github.com/Ac-Ey/mars_bar">github.com/Ac-Ey/mars_bar</a></p>
  <ul>
    <li>Built in a team: a Mars spacewalk map and safety planner for a 1 km square of Jezero Crater using slope hazards derived from USGS HiRISE terrain data.</li>
    <li>Features A* route planning around steep terrain, simulated oxygen budgeting, emergency rerouting, and rover image feed.</li>
  </ul>

  <h2>Certifications</h2>
  <ul>
    <li><b>Certified Penetration Tester (CPT)</b> — CyberSecurity Malaysia (Global ACE), No. GAS-CPT-480 &nbsp;|&nbsp; Apr 2026 – Apr 2029</li>
    <li><b>Krifth Hackathon 2026 (Participation)</b> — Team Lobster Snipers, No. KRF-HK26-84046 &nbsp;|&nbsp; 31 Oct – 3 Nov 2026</li>
    <li><b>Introduction to IoT and Digital Transformation</b> — Cisco Networking Academy (UiTM Perlis) &nbsp;|&nbsp; Feb 2026</li>
    <li><b>CCNA: Introduction to Networks (course completion)</b> — Cisco Networking Academy (UiTM Perlis) &nbsp;|&nbsp; Oct 2025</li>
  </ul>

  <div class="note">Phone number, full certificate originals, and academic references available upon direct request.</div>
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
