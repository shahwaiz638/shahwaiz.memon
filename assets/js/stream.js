/* Streaming-style portfolio: data, rows, viewer picker, detail dialog. No dependencies. */
const GH = 'https://github.com/shahwaiz638';

const projects = {
    gomart: { name: 'GoMart Management System', type: 'Software engineering project', image: 'assets/img/GoMart.png', url: `${GH}/Mart_Managment_System`, description: 'Desktop retail management system covering sales, inventory, customers, suppliers, reporting, and cashier authentication.', tech: ['Java', 'JavaFX', 'OOP', 'Reporting'], shows: ['Desktop application design', 'Object-oriented structure', 'Features built around how staff actually work'] },
    cafesol: { name: 'CafeSol', type: 'Team project / web app', image: 'assets/img/cafe_sol.jpg', url: `${GH}/CafeSol`, description: 'Cafeteria ordering app built by a team of four: a React front end and five Solidity smart contracts for menus, orders, payments, rewards, and promotions.', tech: ['React', 'JavaScript', 'Solidity', 'Teamwork'], shows: ['Web development', 'Working in a team of four', 'Turning user needs into features'] },
    caption: { name: 'CaptionCraft', type: 'Undergraduate capstone / NUCES FAST', image: 'assets/img/caption_craft.png', url: `${GH}/caption_craft`, description: 'Image-to-description system with a FastAPI backend and mobile client, powered by BLIP-2 captions and a distilled Llama 2 student model. Published at IEEE AIBThings 2024.', tech: ['FastAPI', 'PyTorch', 'Llama 2', 'Flutter'], shows: ['Backend services behind a client app', 'Knowledge distillation', 'Research carried through to a working system'] },
    thermostat: { name: 'Smart Thermostat Firmware & Intrusion Detection', short: 'Smart Thermostat & Intrusion Detection', type: 'Directed studies / UVic', image: 'assets/img/intrusion_detection.jpg', url: `${GH}/embedded-iot-ai-security`, description: 'Raspberry Pi Pico W thermostat firmware in C++ and MicroPython with sensing, heating and cooling logic, Wi-Fi and MQTT, plus ML detectors trained on labelled attack traffic.', tech: ['C++', 'MicroPython', 'MQTT', 'scikit-learn'], shows: ['Embedded software on real hardware', 'Testing a device against misuse', 'Machine learning for attack detection'] },
    netemu: { name: 'Network Emulator', type: 'C++ systems project', image: 'assets/img/network_emulator.jpg', url: `${GH}/Network-Emulator`, description: 'Network simulator with routers, priority queues, dynamic routing tables, Dijkstra shortest paths, and delay simulation.', tech: ['C++', 'Dijkstra', 'Splay trees', 'Data structures'], shows: ['C++ and data structures', 'Building a larger program from clear components'] },
    bloodbank: { name: 'BloodBank', type: 'Android app', image: 'assets/img/BloodBank_1.png', url: `${GH}/BloodBank`, description: 'Android app connecting blood donors and recipients with blood-group filtering and Firebase authentication.', tech: ['Java', 'Android', 'Firebase', 'Realtime Database'], shows: ['Mobile development', 'Authentication and live data'] },
    pim: { name: 'Automated Product Information Management', short: 'Automated Product Management', type: 'Professional project / Scala Teams', image: 'assets/img/automated_product_management.png', description: 'RAG and multi-agent workflows for querying, creating, validating, and updating structured product data.', tech: ['Python', 'LangGraph', 'Vertex AI', 'MCP'], shows: ['Production agentic AI', 'Structured data and validation'], note: 'This is professional work, so the code is proprietary and not public.' },
    battery: { name: 'Battery Systems Optimization', type: 'M.Eng. project / UVic', image: 'assets/img/battery_optimizer.jpg', url: `${GH}/battery-optimizer`, description: 'Lightweight models for battery state-of-health and remaining-useful-life prediction under hardware constraints.', tech: ['Python', 'MATLAB', 'PyTorch', 'NumPy'], shows: ['Efficient ML under hardware limits', 'Benchmarking accuracy against latency'] },
    securetext: { name: 'SecureText', type: 'Security project', image: 'assets/img/secure_text.jpg', url: `${GH}/SecureText`, description: 'A secure text project exploring protected message handling and practical security-focused application design.', tech: ['Python', 'Security', 'Text processing'], shows: ['Security-aware application design'] },
    hackathon: { name: 'mass_hackathon_AI', type: 'Hackathon project', image: 'assets/img/mass_hackathon.jpg', url: `${GH}/mass_hackathon_AI`, description: 'Generative AI job price estimator built as a deployable agent application.', tech: ['Python', 'Google ADK', 'Docker', 'Fly.io'], shows: ['Shipping a working agent quickly', 'Containerised deployment'] },
    forecast: { name: 'Supply-Demand Forecasting', type: 'Machine learning project', image: 'assets/img/SupplyDemand.png', url: `${GH}/Supply-Demand-Forecasting`, description: 'Forecasts ride-hailing supply-demand gaps by region and time using regression and tree-based models.', tech: ['Python', 'Pandas', 'Regression', 'Decision trees'], shows: ['Data joins and feature building', 'Careful model evaluation'] },
    chess: { name: 'chess_AI', type: 'AI game project', image: 'assets/img/ChessAI.png', url: `${GH}/chess_AI`, description: 'Command-line chess game where the computer plays with Min-Max and Alpha-Beta Pruning.', tech: ['Python', 'Min-Max', 'Alpha-Beta pruning'], shows: ['Search algorithms'] },
    faceswap: { name: 'FaceSwap', type: 'Computer vision project', image: 'assets/img/faceswap.jpg', url: `${GH}/FaceSwap`, description: 'Face-swapping experiment using face analysis, image processing, and notebook-based experimentation.', tech: ['Python', 'InsightFace', 'OpenCV', 'Hugging Face'], shows: ['Computer vision experimentation'] }
};

const paper = { name: 'A Light-Weight Image to Description Model Using Knowledge Distillation', short: 'IEEE paper: Light-Weight Image to Description Model', type: 'Published research / IEEE AIBThings 2024', image: 'assets/img/caption_craft.png', url: 'https://doi.org/10.1109/aibthings63359.2024.10863400', urlLabel: 'Read the paper', description: 'Distilled LLaMA 2 7B into a 247M-parameter student model for e-commerce product descriptions, cutting computation cost by about 96%, memory by about 93% and inference time by 88%.', tech: ['Knowledge distillation', 'LLaMA 2', 'BLIP-2', 'PyTorch'], shows: ['Peer-reviewed publication', 'Second of five authors'] };

const questions = [
    { name: 'Efficient intelligence', type: 'Research question', description: 'How can models become lighter and faster without sacrificing the capabilities that make them useful?', tech: ['Model efficiency', 'Edge AI'] },
    { name: 'Reliable agents', type: 'Research question', description: 'How can tool-using AI systems be evaluated, observed, and constrained when failures emerge across multi-step workflows?', tech: ['Agentic AI', 'Evaluation'] },
    { name: 'Intelligent defence', type: 'Research question', description: 'How can ML detect attacks against connected devices without unacceptable latency or false positives?', tech: ['IoT security', 'Detection'] }
];

const journey = [
    { ep: 'NOW PLAYING', now: true, name: 'M.Eng. Electrical & Computer Engineering', org: 'University of Victoria // Jan 2026 to now', line: 'Thermostat firmware, attack detection for IoT devices, and efficient ML for battery health.', points: ['Graduate Co-op program, Victoria, BC.', 'Directed study: smart thermostat firmware in C++ and MicroPython with ML-based intrusion detection.', 'M.Eng. project: lightweight models for battery state-of-health and remaining-useful-life prediction.'] },
    { ep: 'EPISODE 04', name: 'Teaching Assistant', org: 'University of Victoria // May 2026 to now', line: 'SENG 265 Software Development Methods: lab tutorials and group demo marking.', points: ['Lead lab tutorials on designing, coding and debugging programs.', 'Mark group demos with a shared score sheet.', 'Also a TA for pattern recognition and blockchain courses.'] },
    { ep: 'EPISODE 03', name: 'Junior Machine Learning Engineer', org: 'Scala Teams LLC // Jun 2024 to Apr 2026 // Manchester, NH, USA (remote)', line: 'Production LLM and multi-agent systems with RAG, tools, evaluation and observability.', points: ['Built production LLM and multi-agent systems with RAG, tools and structured data.', 'Parallelized Python and SQL benchmarks to reduce evaluation time by 53%.', 'Worked with APIs, evaluation pipelines and observable cloud systems.'] },
    { ep: 'EPISODE 02', name: 'Research Assistant Intern', org: 'Data-Insight Lab // Aug 2023 to May 2024', line: 'Published IEEE research on knowledge distillation for image-to-description models.', points: ['Co-authored a paper at IEEE AIBThings 2024.', 'Built the data pipeline, FastAPI backend and mobile client behind an image-to-description system.'] },
    { ep: 'EPISODE 01', name: 'B.Sc. Computer Science', org: 'NUCES FAST, Islamabad // 2020 to 2024', line: 'Where the software projects started: desktop, web, mobile and systems.', points: ['Projects from this period include GoMart, CafeSol, BloodBank, Network Emulator and CaptionCraft.'] }
];

const credentials = [
    { name: 'Neural Networks and Deep Learning', by: 'DeepLearning.AI / Coursera', image: 'assets/img/NeuralNets.png', url: 'https://coursera.org/share/182d3b58bdf3de32404c46eb646efd61' },
    { name: 'RLHF: AI in Python', by: 'Udemy', image: 'assets/img/RLHF.jpg', url: 'https://udemy-certificate.s3.amazonaws.com/image/UC-6504157d-03e1-4bdd-a5b2-ccfe8731a8e4.jpg' },
    { name: 'Microsoft Azure Fundamentals', by: 'Microsoft', image: 'assets/img/AZ-400-Microsoft.jpg', url: 'https://learn.microsoft.com/en-us/users/shahwaizmemon-3116/credentials/e91dad24ae69baa5' },
    { name: 'AWS Cloud Foundations', by: 'AWS Academy / Credly', image: 'assets/img/AWS.png', url: 'https://www.credly.com/badges/b5031ff3-8df5-4256-bf9e-b521e1b79f35/linked_in_profile' },
    { name: 'Azure Data Engineering', by: 'Microsoft / Coursera', image: 'assets/img/data_engineering.png', url: 'https://coursera.org/share/dd584d8a7fc94298754ffe1f8dd8b6ac' },
    { name: 'Introduction to HTML5', by: 'University of Michigan / Coursera', image: 'assets/img/Intro_html.png', url: 'https://www.coursera.org/account/accomplishments/verify/4J4BPNGDA8U9' }
];

const rowDefs = {
    top: { title: 'Top picks', note: 'START HERE', kind: 'ranked', items: ['gomart', 'cafesol', 'caption', 'thermostat', 'netemu'] },
    software: { title: 'Software Engineering', note: 'APPS, FIRMWARE, SYSTEMS', kind: 'project', items: ['gomart', 'cafesol', 'bloodbank', 'netemu', 'thermostat', 'caption', 'securetext', 'pim'] },
    ai: { title: 'AI & Machine Learning', note: 'MODELS AND AGENTS', kind: 'project', items: ['caption', 'pim', 'battery', 'hackathon', 'forecast', 'chess', 'faceswap'] },
    security: { title: 'Security & Connected Devices', note: 'IOT, NETWORKS, DEFENCE', kind: 'project', items: ['thermostat', 'securetext', 'netemu'] },
    research: { title: 'Research', note: 'PUBLISHED AND IN PROGRESS', kind: 'research' },
    journey: { title: 'The story so far', note: 'FIVE EPISODES', kind: 'journey' },
    credentials: { title: 'Credentials', note: 'VERIFIED', kind: 'credentials' }
};

const views = {
    recruiter: { label: 'Recruiter', icon: 'bi-lightning-charge-fill', tile: 't1', feature: 'gomart', order: ['top', 'journey', 'software', 'ai', 'security', 'research', 'credentials'] },
    software: { label: 'Software Engineering', icon: 'bi-code-slash', tile: 't2', feature: 'gomart', order: ['software', 'top', 'journey', 'security', 'ai', 'research', 'credentials'] },
    ai: { label: 'AI & Research', icon: 'bi-cpu', tile: 't3', feature: 'caption', order: ['ai', 'research', 'top', 'journey', 'software', 'security', 'credentials'] },
    security: { label: 'Security', icon: 'bi-shield-lock', tile: 't4', feature: 'thermostat', order: ['security', 'top', 'software', 'journey', 'ai', 'research', 'credentials'] }
};

const $ = (sel) => document.querySelector(sel);
const esc = (text) => String(text).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const tags = (list) => list.map((item) => `<span class="tag">${esc(item)}</span>`).join('');
const registry = [];
const register = (item) => registry.push(item) - 1;

const projectCard = (item, flag) => `<div class="card-thumb"><img src="${item.image}" alt="" loading="lazy">${flag ? `<span class="card-flag">${flag}</span>` : ''}<span class="card-label">${esc(item.short || item.name)}</span></div><div class="card-info"><p>${esc(item.type)}</p><div class="tags">${tags(item.tech.slice(0, 3))}</div></div>`;

const renderRow = (key) => {
    const def = rowDefs[key];
    let cards = '';
    if (def.kind === 'ranked') {
        cards = def.items.map((id, index) => `<button type="button" class="card" data-item="${register(projects[id])}" aria-label="Number ${index + 1}: ${esc(projects[id].name)}"><span class="rank" aria-hidden="true">${index + 1}</span><span class="card-inner">${projectCard(projects[id])}</span></button>`).join('');
    } else if (def.kind === 'project') {
        cards = def.items.map((id) => `<button type="button" class="card" data-item="${register(projects[id])}">${projectCard(projects[id])}</button>`).join('');
    } else if (def.kind === 'research') {
        cards = `<button type="button" class="card" data-item="${register(paper)}">${projectCard(paper, 'PUBLISHED')}</button>` + questions.map((item, index) => `<button type="button" class="card episode" data-item="${register(item)}"><span class="ep-num">QUESTION 0${index + 1}</span><h3>${esc(item.name)}</h3><p class="ep-line">${esc(item.description)}</p></button>`).join('');
    } else if (def.kind === 'journey') {
        cards = journey.map((item) => `<button type="button" class="card episode ${item.now ? 'now' : ''}" data-item="${register({ ...item, type: item.org, description: item.line })}"><span class="ep-num">${item.ep}</span><h3>${esc(item.name)}</h3><p class="ep-org">${esc(item.org)}</p><p class="ep-line">${esc(item.line)}</p></button>`).join('');
    } else if (def.kind === 'credentials') {
        cards = credentials.map((item) => `<a class="card cred" href="${item.url}" target="_blank" rel="noreferrer"><div class="card-thumb"><img src="${item.image}" alt="" loading="lazy"></div><p class="cred-name">${esc(item.name)}<small>${esc(item.by)} <i class="bi bi-box-arrow-up-right"></i></small></p></a>`).join('');
    }
    return `<section class="row ${def.kind === 'ranked' ? 'ranked' : ''}" id="row-${key}" aria-labelledby="row-${key}-title"><h2 class="row-title" id="row-${key}-title">${esc(def.title)}<small>${def.note}</small></h2><button type="button" class="row-arrow prev" aria-label="Scroll ${esc(def.title)} left"><i class="bi bi-chevron-left"></i></button><div class="track">${cards}</div><button type="button" class="row-arrow next" aria-label="Scroll ${esc(def.title)} right"><i class="bi bi-chevron-right"></i></button></section>`;
};

/* ---------- Detail dialog ---------- */
const detail = $('#detail');
const openDetail = (item) => {
    const hero = detail.querySelector('.detail-hero');
    hero.classList.toggle('plain', !item.image);
    $('#detailImage').src = item.image || '';
    $('#detailType').textContent = item.type || '';
    $('#detailTitle').textContent = item.name;
    $('#detailActions').innerHTML = item.url ? `<a class="btn btn-solid" href="${item.url}" target="_blank" rel="noreferrer"><i class="bi bi-play-fill"></i> ${item.urlLabel || 'Open repository'}</a>` : '';
    const points = item.points ? `<ul>${item.points.map((point) => `<li>${esc(point)}</li>`).join('')}</ul>` : '';
    $('#detailMain').innerHTML = `<p>${esc(item.description)}</p>${item.note ? `<p><small>${esc(item.note)}</small></p>` : ''}${points}`;
    $('#detailSide').innerHTML = `<dl>${item.tech ? `<dt>BUILT WITH</dt><dd>${tags(item.tech)}</dd>` : ''}</dl>${item.shows ? `<dl><dt>THIS SHOWS</dt><dd>${tags(item.shows)}</dd></dl>` : ''}`;
    if (typeof detail.showModal === 'function') detail.showModal(); else detail.setAttribute('open', '');
};
$('#detailClose').addEventListener('click', () => detail.close());
detail.addEventListener('click', (event) => { if (event.target === detail) detail.close(); });

/* ---------- Billboard ---------- */
let featured = projects.gomart;
const setBillboard = (id) => {
    featured = projects[id];
    const image = $('#bbImage');
    image.src = featured.image;
    image.classList.remove('swap');
    void image.offsetWidth;
    image.classList.add('swap');
    const art = $('#bbArt');
    $('#bbArtImage').src = featured.image;
    art.classList.remove('swap');
    void art.offsetWidth;
    art.classList.add('swap');
    $('#bbTitle').textContent = featured.short || featured.name;
    $('#bbKicker').textContent = featured.type.toUpperCase();
    $('#bbDesc').textContent = featured.description;
    $('#bbMeta').innerHTML = `<span class="hot">FEATURED</span>${featured.tech.map((item) => `<span>${esc(item)}</span>`).join('')}`;
    $('#bbOpen').href = featured.url;
};
$('#bbInfo').addEventListener('click', () => openDetail(featured));

/* ---------- Views ---------- */
const rowsEl = $('#rows');
const updateArrows = (row) => {
    const track = row.querySelector('.track');
    row.querySelector('.prev').disabled = track.scrollLeft < 8;
    row.querySelector('.next').disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
};
const applyView = (key) => {
    const view = views[key] || views.recruiter;
    registry.length = 0;
    rowsEl.innerHTML = view.order.map(renderRow).join('');
    rowsEl.querySelectorAll('.row').forEach((row) => {
        const track = row.querySelector('.track');
        row.querySelector('.prev').addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * .85, behavior: 'smooth' }));
        row.querySelector('.next').addEventListener('click', () => track.scrollBy({ left: track.clientWidth * .85, behavior: 'smooth' }));
        track.addEventListener('scroll', () => updateArrows(row), { passive: true });
        updateArrows(row);
    });
    setBillboard(view.feature);
    $('#viewName').textContent = view.label;
    $('#viewIcon').className = `viewer-tile mini ${view.tile}`;
    $('#viewIcon').innerHTML = `<i class="bi ${view.icon}"></i>`;
};
rowsEl.addEventListener('click', (event) => {
    const card = event.target.closest('[data-item]');
    if (card) openDetail(registry[Number(card.dataset.item)]);
});

const remember = (key) => { try { localStorage.setItem('sm-view', key); } catch (err) { /* storage unavailable */ } };
const recall = () => { try { return localStorage.getItem('sm-view'); } catch (err) { return null; } };
const closeGate = () => document.body.classList.remove('gate-open');
const openGate = () => { document.body.classList.add('gate-open'); document.querySelector('.viewer').focus(); };

document.querySelectorAll('.viewer').forEach((button) => button.addEventListener('click', () => {
    applyView(button.dataset.view);
    remember(button.dataset.view);
    closeGate();
    window.scrollTo(0, 0);
}));
$('#viewSwitch').addEventListener('click', openGate);

const saved = recall();
applyView(saved);
if (saved && views[saved]) closeGate();

/* ---------- Intro + nav ---------- */
const intro = $('#intro');
const endIntro = () => intro.classList.add('done');
if (saved) endIntro(); else { setTimeout(endIntro, 2600); intro.addEventListener('click', endIntro); }
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => rowsEl.querySelectorAll('.row').forEach(updateArrows));
onScroll();

/* ---------- Accessibility controls ---------- */
const root = document.documentElement;
const a11yPanel = $('#a11yPanel');
const a11yToggle = $('#a11yToggle');
const sizes = [100, 112, 125, 140];
let a11y = { size: 0, contrast: false, motion: false, spacing: false, links: false };
try { a11y = { ...a11y, ...JSON.parse(localStorage.getItem('sm-a11y') || '{}') }; } catch (err) { /* storage unavailable */ }
const applyA11y = () => {
    ['contrast', 'motion', 'spacing', 'links'].forEach((key) => {
        root.classList.toggle(`a11y-${key}`, Boolean(a11y[key]));
        document.querySelector(`[data-a11y="${key}"]`).setAttribute('aria-pressed', String(Boolean(a11y[key])));
    });
    a11y.size = Math.min(Math.max(Number(a11y.size) || 0, 0), sizes.length - 1);
    document.body.style.zoom = a11y.size ? String(sizes[a11y.size] / 100) : '';
    $('#a11ySize').textContent = `${sizes[a11y.size]}%`;
    $('#a11ySmaller').disabled = a11y.size === 0;
    $('#a11yLarger').disabled = a11y.size === sizes.length - 1;
    try { localStorage.setItem('sm-a11y', JSON.stringify(a11y)); } catch (err) { /* storage unavailable */ }
    window.dispatchEvent(new Event('resize'));
};
const setPanel = (open) => {
    a11yPanel.hidden = !open;
    a11yToggle.setAttribute('aria-expanded', String(open));
    if (open) $('#a11yClose').focus();
};
a11yToggle.addEventListener('click', () => setPanel(a11yPanel.hidden));
$('#a11yClose').addEventListener('click', () => { setPanel(false); a11yToggle.focus(); });
document.querySelectorAll('[data-a11y]').forEach((button) => button.addEventListener('click', () => { a11y[button.dataset.a11y] = !a11y[button.dataset.a11y]; applyA11y(); }));
$('#a11ySmaller').addEventListener('click', () => { a11y.size -= 1; applyA11y(); });
$('#a11yLarger').addEventListener('click', () => { a11y.size += 1; applyA11y(); });
$('#a11yReset').addEventListener('click', () => { a11y = { size: 0, contrast: false, motion: false, spacing: false, links: false }; applyA11y(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !a11yPanel.hidden) { setPanel(false); a11yToggle.focus(); } });
document.addEventListener('click', (event) => { if (!a11yPanel.hidden && !a11yPanel.contains(event.target) && !a11yToggle.contains(event.target)) setPanel(false); });
applyA11y();
