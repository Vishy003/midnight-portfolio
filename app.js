const projects = [
  {
    id: 'ots', title: 'Optimizing Transportation for Sustainability', demo: 'https://ots-vishakha.onrender.com/', category: 'software', label: 'Sustainable ride-sharing · Group project', repo: 'OTS-Sustainable-Transportation', repoPrivate: true,
    visualTitle: 'A shared ride, from start to finish.', visualNodes: ['Rider', 'Vehicle', 'Shared ride'], visualNote: 'Spring Boot · Ride scheduling · Reward points',
    summary: 'My group and I built a ride-sharing app where riders can register a vehicle, offer a trip, and join an available ride.',
    tools: ['Java', 'Spring Boot', 'JPA', 'Apache Derby', 'Selenium', 'Render'],
    problem: 'Helped riders arrange shared trips and compare the vehicle and fuel options available for a journey.',
    implementation: ['Used Spring Boot and JPA to manage riders, vehicles, and rides in an Apache Derby database.', 'Added one-time and recurring rides, available-ride listings, and a flow for joining another rider’s trip.', 'Used Selenium to read route distances from Google Maps and calculate ride reward points.'],
    result: 'Riders can offer a trip, join another rider’s journey, and earn reward points based on distance. Deployed the app on Render’s free plan. The demo may take a couple of minutes to wake up, and records may reset after a restart.',
    evidence: []
  },
  {
  "id": "ucinsure",
  "title": "UCInsure",
  "demo": "https://ucinsure-vishakha.onrender.com/",
  "category": "data",
  "label": "Climate risk · Group project",
  "repo": "MCS_UCInsure",
  "branch": "deploy/render-free",
  "image": "assets/ucinsure.png",
  "imageAlt": "Risk-score comparison chart included in the UCInsure project",
  "caption": "Project sample chart",
  "summary": "My group and I built an app to upload disaster-risk datasets and explore flood, hurricane, and wildfire analysis.",
  "tools": [
    "React",
    "TypeScript",
    "FastAPI",
    "Scikit-learn",
    "Leaflet",
    "Render"
  ],
  "problem": "Turned uploaded CSV records into risk scores, charts, and geographic views for three types of climate hazards.",
  "implementation": [
    "Used Python, Pandas, and Scikit-learn for data preparation and model analysis.",
    "Connected the React interface to FastAPI endpoints for CSV uploads, sample downloads, and predictions.",
    "Added geographic risk maps, damage summaries, and downloadable PDF reports."
  ],
  "result": "Deployed the frontend and API together on Render’s free plan. All three hosted prediction endpoints passed checks with the generated sample datasets. Accounts and saved results use browser storage. The free service may take about a minute to wake after inactivity.",
  "evidence": [
    {
      "label": "Prediction API",
      "path": "src/api.py"
    },
    {
      "label": "Analysis interface and PDF report",
      "path": "frontend/src/pages/Analysis.tsx"
    },
    {
      "label": "Deployment setup",
      "path": "Dockerfile"
    }
  ]
},
  {
    id: 'northstar', title: 'NorthstarIQ', demo: 'https://northstariq-vishakha.streamlit.app/', category: 'data', label: 'Product & growth analytics', image: 'assets/northstariq.png', imageAlt: 'NorthstarIQ Excel executive workbook with KPIs, funnel and experiment charts', caption: 'Excel dashboard · simulated data', repo: 'NorthstarIQ',
    summary: 'Built a dashboard to track where users sign up, where they drop off, and which channels bring in paying customers.',
    tools: ['Python', 'SQL', 'Pandas', 'Streamlit', 'Excel'],
    problem: 'Followed the user journey from signup to paid subscription and compared conversion across acquisition channels.',
    implementation: ['Used Pandas to clean and join product events, subscriptions, and marketing spend, then loaded them into SQLite.', 'Wrote SQL queries for activation, conversion, churn, monthly recurring revenue, and acquisition cost.', 'Presented the results in Streamlit and Excel, with views for retention cohorts and an onboarding A/B test.'],
    result: 'The dataset contains 6,000 simulated users and over 37,000 events. In the simulated A/B test, Variant B had a 13.04% relative lift in paid conversion. Included the calculations and metric definitions alongside the results.',
    evidence: [{label: 'Dashboard implementation', path: 'dashboard/app.py'}, {label: 'Reusable SQL', path: 'sql/'}, {label: 'Experiment results', path: 'outputs/northstariq/ab_test_summary.json'}]
  },
  {
    id: 'hearthly', title: 'Hearthly', category: 'software', label: 'Full-stack product engineering', repo: 'hearthly-agent-platform',
    summary: 'Built a home-services app where customers can find an appointment, book a visit, and manage it from their account.',
    tools: ['React', 'TypeScript', 'FastAPI', 'GraphQL', 'SQLite'],
    problem: 'Handled unsupported ZIP codes, unavailable appointment slots, and attempts to access another customer’s booking.',
    implementation: ['Built the service catalogue, availability picker, booking flow, and account pages in React and TypeScript.', 'Used FastAPI for the backend and shared the authentication and booking logic between REST and GraphQL.', 'Added a database constraint to prevent double booking and stored the steps taken by the service recommendation agent.'],
    result: 'Customers can sign up, book a visit, view past appointments, and cancel a booking. Used sample services and appointments for the demo and included tests for booking rules, account access, and agent behavior.',
    evidence: [{label: 'GraphQL design and verification', path: 'docs/graphql.md'}, {label: 'Backend implementation', path: 'backend/'}, {label: 'Frontend implementation', path: 'frontend/'}]
  },
  {
    id: 'atlas', title: 'Atlas', category: 'software', label: 'Applied AI & retrieval', repo: 'enterprise-knowledge-assistant', image: 'assets/atlas.png', imageAlt: 'Atlas application showing a retrieved answer and its original source passage', caption: 'Answer and source passage',
    summary: 'Built a document search app that shows the passage behind each answer and limits results to documents the user can access.',
    tools: ['React', 'TypeScript', 'FastAPI', 'ONNX', 'SQLite'],
    problem: 'Made each answer traceable to the source passage it came from.',
    implementation: ['Used BGE embeddings through FastEmbed and ONNX to find relevant passages, with SQLite storing documents and vectors.', 'Built document upload and deletion, handled repeated uploads, and checked access roles on the server.', 'Checked that quoted text exists in the source and added an evaluation page with 96 questions.'],
    result: 'The app retrieves answers from uploaded documents and links each answer to its source. Its default mode extracts existing passages and runs without a paid model API. Added an evaluation view to inspect missed answers.',
    evidence: [{label: 'Implementation and setup', path: 'README.md'}, {label: 'Dataset provenance', path: 'DATA_CARD.md'}, {label: 'Source code', path: 'backend/'}]
  },
  {
    id: 'glasses', title: 'Recording Glasses', category: 'systems', label: 'Embedded systems · Group project', repo: 'CS244P-Recording-Glasses', image: 'assets/recording-glasses-concept.png', imageAlt: 'Recording glasses with an integrated camera and circuit board', caption: '',
    summary: 'My group and I built a wearable ESP32-S3 camera prototype with a local server for recording and monitoring.',
    tools: ['C++', 'ESP32-S3', 'MQTT', 'Grafana'],
    problem: 'Captured footage from a small wearable device and monitored its status through a local dashboard.',
    implementation: ['Used a XIAO ESP32S3 Sense board and C++ firmware for the camera.', 'Connected the device to a local MQTT server and used Grafana for monitoring.', 'Kept capture logs, camera frames, and architecture diagrams alongside the code.'],
    result: 'My group and I captured real camera footage with the prototype. The repository contains the firmware, setup details, and device capture evidence.',
    extraImage: 'assets/glasses-system.png', evidence: [{label: 'Firmware and system documentation', path: 'README.md'}]
  }
];

const grid = document.querySelector('#projects');
const dialog = document.querySelector('#case-study');
const content = document.querySelector('#case-content');
const sourceUrl = (project, path = '') => `https://github.com/Vishy003/${project.repo}${path ? `/${path.endsWith('/') ? 'tree' : 'blob'}/${project.branch || 'main'}/${path}` : ''}`;
const projectVisual = (project) => `<div class="architecture"><span class="flow-title">${project.visualTitle || 'A booking, from end to end.'}</span><div class="flow">${(project.visualNodes || ['React', 'FastAPI', 'SQLite']).map(node => `<span>${node}</span>`).join('<small>→</small>')}</div><p>${project.visualNote || 'REST + GraphQL · Account access · Booking rules'}</p></div>`;
const tags = (project) => `<div class="tags">${project.tools.map(tool => `<span>${tool}</span>`).join('')}</div>`;

grid.innerHTML = projects.map(project => `<article class="project" data-category="${project.category}"><div class="project-visual">${project.image ? `<img src="${project.image}" alt="${project.imageAlt}" loading="lazy" width="600" height="300">${project.caption ? `<span class="image-note">${project.caption}</span>` : ''}` : projectVisual(project)}</div><div class="project-body"><span class="project-label">${project.label}</span><h3>${project.title}</h3><p>${project.summary}</p>${tags(project)}<div class="project-links">${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` : ''}<button class="case-button" data-case="${project.id}">Read about the project ↗</button>${project.repoPrivate ? '<span>Source kept private</span>' : `<a href="${sourceUrl(project)}" target="_blank" rel="noopener noreferrer">Source code ↗</a>`}</div></div></article>`).join('');

let lastTrigger;
grid.addEventListener('click', event => {
  const trigger = event.target.closest('[data-case]');
  if (!trigger) return;
  const project = projects.find(item => item.id === trigger.dataset.case);
  lastTrigger = trigger;
  content.innerHTML = `<p class="project-label">${project.label}</p><h2 id="case-title">${project.title}</h2>${tags(project)}${project.demo ? `<p><a class="button primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">Open live demo ↗</a></p>` : ''}${project.image ? `<img class="case-image" src="${project.image}" alt="${project.imageAlt}">${project.caption ? `<p class="image-note-static">${project.caption}</p>` : ''}` : ''}<section class="case-section"><h3>The goal</h3><p>${project.problem}</p></section><section class="case-section"><h3>What went into it</h3><ul>${project.implementation.map(item => `<li>${item}</li>`).join('')}</ul></section><section class="case-section"><h3>The result</h3><p>${project.result}</p></section>${project.extraImage ? `<img class="case-image" src="${project.extraImage}" alt="Recording Glasses system architecture diagram">` : ''}<section class="case-section"><h3>Code and project notes</h3>${project.repoPrivate ? '<p>The source repository is private. The live demo is available above; use fictional details and a demo password.</p>' : ''}<ul>${project.evidence.map(item => `<li><a href="${sourceUrl(project, item.path)}" target="_blank" rel="noopener noreferrer">${item.label} ↗</a></li>`).join('')}</ul></section>`;
  dialog.showModal();
  document.body.classList.add('modal-open');
  dialog.scrollTop = 0;
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); lastTrigger?.focus(); });
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  grid.querySelectorAll('.project').forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
  document.querySelector('#results').textContent = `${grid.querySelectorAll('.project:not([hidden])').length} projects shown`;
}));
const themeButton = document.querySelector('#theme');
themeButton.addEventListener('click', () => {
  const light = document.body.classList.toggle('light');
  themeButton.textContent = light ? '☀' : '☾';
  themeButton.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
});
const typewriter = document.querySelector('#typewriter');
const phrases = ['Full-stack developer.', 'Data explorer.', 'Embedded systems builder.'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
function typeNext() {
  if (reducedMotion.matches) { typewriter.textContent = phrases[0]; return; }
  const phrase = phrases[phraseIndex];
  characterIndex += deleting ? -1 : 1;
  typewriter.textContent = phrase.slice(0, characterIndex);
  let delay = deleting ? 35 : 75;
  if (characterIndex === phrase.length) { deleting = true; delay = 1700; }
  if (characterIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 350; }
  window.setTimeout(typeNext, delay);
}
typeNext();
