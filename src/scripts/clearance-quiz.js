// Quiz-Logik der Clearance-Seite, unverändert aus der alten clearance.html (ohne Menü und Partikel).
// SVG SEAL
const SEAL_SVG = `<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%"><circle cx="30" cy="30" r="28" stroke="rgba(45,212,191,0.4)" stroke-width="0.5"/><circle cx="30" cy="30" r="22" stroke="rgba(45,212,191,0.3)" stroke-width="0.5"/><circle cx="30" cy="30" r="8" stroke="rgba(45,212,191,0.5)" stroke-width="0.5"/><line x1="30" y1="2" x2="30" y2="14" stroke="rgba(45,212,191,0.3)" stroke-width="0.5"/><line x1="30" y1="46" x2="30" y2="58" stroke="rgba(45,212,191,0.3)" stroke-width="0.5"/><line x1="2" y1="30" x2="14" y2="30" stroke="rgba(45,212,191,0.3)" stroke-width="0.5"/><line x1="46" y1="30" x2="58" y2="30" stroke="rgba(45,212,191,0.3)" stroke-width="0.5"/></svg>`;

// QUESTIONS — 8 fields, weighted scoring
const QUESTIONS = [
  {
    field: 'Approach Style',
    prompt: 'You arrive somewhere you\'ve never been. What do you do first?',
    answers: [
      {text: 'Find the highest point and get an overview.', scores: {ddu:2, adventurer:1}},
      {text: 'Look for a system. How does this place work?', scores: {dream_eng:2, goblin_eng:1}},
      {text: 'Find someone who looks like they know things.', scores: {liaison:2}},
      {text: 'Walk until something catches your attention.', scores: {field_spec:2, receptive:1}},
    ]
  },
  {
    field: 'Attention Focus',
    prompt: 'A room full of unfamiliar things. What do you notice first?',
    answers: [
      {text: 'The structure. How it was built, what connects to what.', scores: {goblin_eng:2, dream_eng:1}},
      {text: 'The feeling. The atmosphere of the place hits you before the details do.', scores: {receptive:2}},
      {text: 'The people. Who\'s comfortable and who isn\'t.', scores: {liaison:2, ddu:1}},
      {text: 'The thing that doesn\'t belong. The odd detail.', scores: {archivist:2, field_spec:1}},
    ]
  },
  {
    field: 'Problem Response',
    prompt: 'Something isn\'t working the way it should. Your instinct is to:',
    answers: [
      {text: 'Try something. If it breaks worse, you\'ll learn faster.', scores: {adventurer:1, ddu:2}},
      {text: 'Take it apart and figure out why.', scores: {goblin_eng:2, dream_eng:1}},
      {text: 'Sit with it. Turn it over in your mind. The answer usually surfaces when you stop forcing it.', scores: {receptive:2, field_spec:1}},
      {text: 'Ask who else has dealt with this before.', scores: {liaison:2, archivist:1}},
    ]
  },
  {
    field: 'Drive',
    prompt: 'When do you feel most alive?',
    answers: [
      {text: 'Discovering something no one else has seen yet.', scores: {field_spec:2, adventurer:1}},
      {text: 'Moving fast. The higher the stakes, the sharper you get.', scores: {ddu:2, adventurer:1}},
      {text: 'A conversation that changes how you see something.', scores: {liaison:2, archivist:1}},
      {text: 'Building something that works exactly the way you imagined.', scores: {dream_eng:2, goblin_eng:1}},
    ]
  },
  {
    field: 'The Unknown',
    prompt: 'You find a door that shouldn\'t be there. What do you do?',
    answers: [
      {text: 'Examine the door itself first. The frame, the hinges, the material.', scores: {goblin_eng:2, archivist:1}},
      {text: 'Open it. Obviously.', scores: {adventurer:2, ddu:1}},
      {text: 'You don\'t know what\'s behind it. But something tells you to go through. You trust that.', scores: {receptive:2}},
      {text: 'Check if anyone else knows about it. If not, document it.', scores: {field_spec:2, archivist:1}},
    ]
  },
  {
    field: 'Purpose',
    prompt: 'What would you spend a lifetime on?',
    answers: [
      {text: 'Perfecting one thing until it works exactly right.', scores: {dream_eng:2, goblin_eng:1}},
      {text: 'Mapping something no one has fully documented.', scores: {field_spec:2, archivist:1}},
      {text: 'Understanding something you can feel but can\'t explain.', scores: {receptive:2}},
      {text: 'Making sure the people around you are okay.', scores: {liaison:2, ddu:1}},
    ]
  },
  {
    field: 'Perception',
    prompt: 'The people closest to you would probably say:',
    answers: [
      {text: '"They notice things the rest of us miss."', scores: {field_spec:2, receptive:1}},
      {text: '"They\'re the one who holds the group together."', scores: {liaison:2}},
      {text: '"They\'re the first one through the door."', scores: {adventurer:2, ddu:1}},
      {text: '"They build things in their head before anyone else understands the problem."', scores: {dream_eng:2, goblin_eng:1}},
    ]
  },
  {
    field: 'Instinct',
    prompt: 'A detail catches your eye that no one else noticed. What do you do?',
    answers: [
      {text: 'Follow it. See where it leads.', scores: {adventurer:2, field_spec:1}},
      {text: 'Act on it. Now. Before the moment passes.', scores: {ddu:2}},
      {text: 'Point it out to whoever\'s with you.', scores: {liaison:2, ddu:1}},
      {text: 'File it away to study later.', scores: {archivist:2, dream_eng:1}},
    ]
  }
];

// 8 CLASSIFICATION PROFILES
const PROFILES = {
  ddu: {
    slug: 'ddu',
    title: 'DDU Field Agent',
    classification: 'IBMDN Visitor Classification \u2014 Field Operations Division',
    locName: 'The Rooftops of Vienna \u2014 DDU Deployment Route 7',
    assignment: 'You\'ve been cleared for a night deployment with Dream Dispersal Unit 7. You\'ll carry dream globes across the rooftops of Vienna, following routes mapped by generations of goblin field agents. Speed matters. Precision matters more. If you perform well, you\'ve been invited to observe a Dreamchasing trial event in Fountainheart Plaza. Few visitors receive that invitation.',
    dossier: 'Your intake profile indicates a bias toward action and a comfort with physical risk that the Bureau rarely sees in civilian visitors. You process information fastest when you\'re moving. Sitting still costs you something. The field units noticed this before we did.',
    footnote: 'Your night deployment has been logged. DDU Route 7 covers the 7th district. Wear appropriate footwear.',
    share: 'The Bureau classified me as DDU Field Agent. Cleared for night deployment across the rooftops of Vienna. The field units noticed something about me before the Bureau did. Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  },
  dream_eng: {
    slug: 'dream-engineer',
    title: 'Dream Engineer',
    classification: 'IBMDN Visitor Classification \u2014 Analytical Division',
    locName: 'Vinaborg Dreamcraft Manufactory \u2014 R&D Wing',
    assignment: 'You\'ve been issued a visitor pass to the Dreamcraft Manufactory. Drizzle Scrollpot and Jilx Fluxspark have agreed to supervise your first dream template. You\'ll work with real essences, real variables, and real consequences if the emotional balance is off. The factory floor is loud, warm, and has been running continuously since before Vienna existed above it.',
    dossier: 'Your intake profile indicates a systematic mind that finds comfort in understanding how things work. You approach the unfamiliar by breaking it into components. The Bureau considers this an asset. The Dream Deck will make immediate sense to you. The emotional variables less so. That\'s where the real work begins.',
    footnote: 'Drizzle has already reviewed your intake form. He has opinions. He usually does.',
    share: 'The Bureau classified me as Dream Engineer. Issued a visitor pass to the Dreamcraft Manufactory. Drizzle has already reviewed my file. He has opinions. Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  },
  adventurer: {
    slug: 'adventurer',
    title: 'Adventurer',
    classification: 'IBMDN Visitor Classification \u2014 Expeditionary Division',
    locName: 'The Triome \u2014 Prism Barrens',
    assignment: 'You\'ve been assigned to an expeditionary survey of the Prism Barrens, one of three biomes sustained by the Trispire Prismbloom. The terrain is hostile and beautiful. Your guide is Twilla Sparkgleam, a veteran field adventurer with a robotic arm, a robotic foot, and a scar across her face that she considers a souvenir. She does not slow down for anyone. Keep up.',
    dossier: 'Your intake profile suggests a fundamental inability to leave the unknown unexplored. This is not recklessness. The Bureau recognises the difference. You assess risk accurately and then choose to proceed anyway. This makes you difficult to manage and extremely useful.',
    footnote: 'Twilla reviewed your file. She said "finally." We are not sure what she meant by that.',
    share: 'The Bureau classified me as Adventurer. Assigned to the Prism Barrens with Twilla Sparkgleam. She reviewed my file and said "finally." Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  },
  field_spec: {
    slug: 'field-specialist',
    title: 'Nocturnal Field Specialist',
    classification: 'IBMDN Visitor Classification \u2014 Field Research Division',
    locName: 'The Triome \u2014 Deep Survey Zone',
    assignment: 'You\'ve been issued a field journal and cataloguing kit. Your assignment is to document nocturnal creatures and flora in the wild. The Triome sustains ecosystems that exist nowhere else. Some specimens have never been formally recorded. Your observations will be reviewed by the Bureau\'s Field Research Division and, if validated, added to the Nocturne Codex.',
    dossier: 'Your intake profile indicates a rare combination of patience and curiosity. You notice what others walk past. You document before you interpret. The Bureau values this discipline. The nocturnal world is full of things that have never been formally recorded. You are the kind of person who changes that.',
    footnote: 'Your field journal will be collected at the end of your visit. Copies are not permitted. Sketches are.',
    share: 'The Bureau classified me as Nocturnal Field Specialist. Issued a field journal and cataloguing kit. Copies are not permitted. Sketches are. Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  },
  receptive: {
    slug: 'receptive',
    title: 'NE Receptive',
    classification: 'IBMDN Visitor Classification \u2014 Status Pending',
    locName: 'The Gloomshade Canopy \u2014 [RESTRICTED]',
    assignment: 'Your assignment has been flagged for senior review. Initial readings indicate an elevated and anomalous sensitivity to Nocturnal Energy. You have been directed to the Gloomshade Canopy, a densely forested region of the Triome that few have reason to enter. Somewhere within it there is a location that has never been visited by a human. The Bureau does not know what is there. You appear to already sense that something is. You have also been noted for an unusual connection to the Trispire Prismbloom. The significance of this is under investigation.',
    dossier: 'Your intake responses fall outside the Bureau\'s standard classification parameters. This is not a negative outcome. It is an unusual one. You perceive things others do not register. Whether this is intuition, sensitivity, or something the Bureau does not yet have terminology for remains under review. You are the first civilian visitor to be directed to this location.',
    footnote: 'Your file has been forwarded to senior council. This is routine. We say that about all of them.',
    share: 'The Bureau flagged my NE signature as anomalous. I\'ve been directed to a restricted location in the Gloomshade Canopy. My file has been forwarded to senior council. They say this is routine. Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  },
  liaison: {
    slug: 'liaison',
    title: 'Liaison',
    classification: 'IBMDN Visitor Classification \u2014 Relational Division',
    locName: 'Shadowlight Promenade \u2014 Unrestricted Access',
    assignment: 'You\'ve been granted unrestricted access to Shadowlight Promenade, the social heart of Vinaborg. The shops, the cafes, The Drowsy Fawn. The Bureau has found that visitors with your profile learn more in two hours on the Promenade than most learn in a week in the library. People talk to you. They tell you things they did not intend to share. This is not a skill the Bureau teaches. You arrived with it.',
    dossier: 'Your intake profile indicates high interpersonal sensitivity and a tendency to orient around the presence and needs of others. The Bureau notes that you are the kind of person rooms reorganise around without anyone noticing. This is considerably more useful than it sounds.',
    footnote: 'Three goblins on the Promenade have already asked about you. You have not yet arrived.',
    share: 'The Bureau classified me as Liaison. Unrestricted Promenade access. Three goblins have already asked about me. I haven\'t arrived yet. Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  },
  goblin_eng: {
    slug: 'goblin-engineer',
    title: 'Goblin Engineer',
    classification: 'IBMDN Visitor Classification \u2014 Technical Division',
    locName: 'Sprocket & Spindle Emporium \u2014 Brasshand Bend',
    assignment: 'You\'ve been directed to Sprocket & Spindle Emporium to assemble a field toolkit. Noggle Rumblegear has volunteered to supervise your first engineering project. Noggle is among the most respected engineers in Vinaborg and has very specific opinions about bolt calibration. You\'ll work with goblin-grade tools, NE-conductive materials, and engineering principles that human physics has not yet arrived at.',
    dossier: 'Your intake profile indicates a mind that thinks in mechanisms. You understand systems by building them, not by reading about them. Your hands reach for things before your conscious mind has decided to investigate. The Bureau finds this trait uncommon in civilian visitors and extremely common in its best engineers.',
    footnote: 'Noggle asked what tools you already own. We told him you\'re human. He said that wasn\'t what he asked.',
    share: 'The Bureau classified me as Goblin Engineer. Noggle Rumblegear asked what tools I already own. They told him I\'m human. He said that wasn\'t what he asked. Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  },
  archivist: {
    slug: 'archivist',
    title: 'Archivist',
    classification: 'IBMDN Visitor Classification \u2014 Academic Division',
    locName: 'Brightspire Arcadia \u2014 Thrum-Kragg Vaulta',
    assignment: 'You\'ve been granted reading privileges at Brightspire Arcadia, the university campus at the academic heart of Vinaborg. At its centre is the Thrum-Kragg Vaulta, the grand library. The goblin name is old. What it translates to is not widely shared. The collection holds records that predate the city above it. Some shelves are not yet open to civilian visitors. You will know which ones because the air near them feels different.',
    dossier: 'Your intake profile indicates strong observational instincts and an above-average tendency to document, retain, and cross-reference. You collect knowledge not to use it but because leaving it uncollected feels wrong. The Bureau recognises this impulse. The Nocturne Codex exists because someone felt exactly the way you do.',
    footnote: 'The vault has a restricted wing. Your clearance does not currently extend to it. This may change.',
    share: 'The Bureau classified me as Archivist. Granted reading privileges at the Thrum-Kragg Vaulta. The vault has a restricted wing. My clearance doesn\'t extend to it. Yet. Take yours: helenaflinn.com/clearance #IBMDNClearance #HelenaFlinn #NocturnalWorld'
  }
};

// GRADIENTS per profile (used until images are ready)
const VISUALS = {
  ddu:          {gradient:'linear-gradient(135deg, #0a1628 0%, #152240 50%, #0a0f1a 100%)', img:'/images/clearance/web/ddu-field-agent.jpg'},
  dream_eng:    {gradient:'linear-gradient(135deg, #1a1a0a 0%, #2a2510 50%, #1a1508 100%)', img:'/images/clearance/web/dream-engineer.jpg'},
  adventurer:   {gradient:'linear-gradient(135deg, #1a1020 0%, #2a1530 50%, #1a0a18 100%)', img:'/images/clearance/web/adventurer.jpg'},
  field_spec:   {gradient:'linear-gradient(135deg, #0a1a10 0%, #0f2a1a 50%, #0a1a10 100%)', img:'/images/clearance/web/field-specialist.jpg'},
  receptive:    {gradient:'linear-gradient(135deg, #0f1a2a 0%, #0a2040 50%, #0f0f1a 100%)', img:'/images/clearance/web/ne-receptive.jpg'},
  liaison:      {gradient:'linear-gradient(135deg, #1a1a0f 0%, #2a2510 50%, #1a1508 100%)', img:'/images/clearance/web/liaison.jpg'},
  goblin_eng:   {gradient:'linear-gradient(135deg, #1a150a 0%, #2a2010 50%, #1a1508 100%)', img:'/images/clearance/web/goblin-engineer.jpg'},
  archivist:    {gradient:'linear-gradient(135deg, #1a0f2a 0%, #2a1540 50%, #0f0a1a 100%)', img:'/images/clearance/web/archivist.jpg'},
};

// STATE
let currentQ = 0;
let scores = {ddu:0, dream_eng:0, adventurer:0, field_spec:0, receptive:0, liaison:0, goblin_eng:0, archivist:0};

function startQuiz() {
  document.getElementById('state-intro').style.display = 'none';
  document.getElementById('state-question').style.display = 'block';
  showQuestion(0);
}

function showQuestion(idx) {
  currentQ = idx;
  const q = QUESTIONS[idx];
  const num = String(idx+1).padStart(2,'0');
  document.getElementById('q-counter').textContent = 'Field ' + num + ' of 08';
  document.getElementById('q-field-name').textContent = q.field;
  document.getElementById('q-text').textContent = q.prompt;

  // Progress bar
  const track = document.getElementById('progress-track');
  track.innerHTML = '';
  for (let i = 0; i < QUESTIONS.length; i++) {
    const pip = document.createElement('div');
    pip.className = 'progress-pip' + (i < idx ? ' filled' : '') + (i === idx ? ' current' : '');
    track.appendChild(pip);
  }

  const list = document.getElementById('q-answers');
  list.innerHTML = '';
  // Shuffle answer order
  const shuffled = [...q.answers].sort(() => Math.random() - 0.5);
  shuffled.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = a.text;
    btn.onclick = () => selectAnswer(a.scores);
    list.appendChild(btn);
  });
}

function selectAnswer(answerScores) {
  // Add weighted scores
  for (const [type, points] of Object.entries(answerScores)) {
    scores[type] = (scores[type] || 0) + points;
  }
  if (currentQ < QUESTIONS.length - 1) {
    showQuestion(currentQ + 1);
  } else {
    showProcessing();
  }
}

function showProcessing() {
  document.getElementById('state-question').style.display = 'none';
  document.getElementById('state-processing').style.display = 'block';
  setTimeout(() => showResult(), 2200);
}

function getProfile() {
  const sorted = Object.entries(scores).sort((a,b) => b[1] - a[1]);
  const topKey = sorted[0][0];
  const topScore = sorted[0][1];

  // Tie-breaking: if top two are tied, use Q5 (the door, index 4) answer
  // In practice the weighted system makes ties rare
  // If still tied, first in sorted order wins (arbitrary but consistent)

  return PROFILES[topKey];
}

function showResult() {
  document.getElementById('state-processing').style.display = 'none';
  document.getElementById('state-result').style.display = 'block';

  const p = getProfile();
  const ref = 'VBG-' + String(Math.floor(1000 + Math.random() * 9000));
  const v = VISUALS[Object.keys(PROFILES).find(k => PROFILES[k] === p)];

  // Hero
  document.getElementById('r-hero-grad').style.background = v.gradient;
  const heroImg = document.getElementById('r-hero-img');
  heroImg.src = v.img;
  heroImg.style.display = '';

  // Content
  document.getElementById('r-ref').textContent = ref;
  document.getElementById('r-class').textContent = p.classification;
  document.getElementById('r-title').textContent = p.title;
  document.getElementById('r-loc-name').textContent = p.locName;
  document.getElementById('r-assignment').textContent = p.assignment;
  document.getElementById('r-dossier').textContent = p.dossier;
  document.getElementById('r-footnote').textContent = p.footnote;

  // Store for share + export + print
  window._shareText = p.share;
  window._currentProfile = p;
  window._currentRef = ref;
  window._currentVisuals = v;

  // Populate print dossier
  document.getElementById('print-hero').src = v.img;
  document.getElementById('print-title').textContent = p.title;
  document.getElementById('print-class').textContent = p.classification;
  document.getElementById('print-ref').textContent = 'Reference: ' + ref;
  document.getElementById('print-loc').textContent = p.locName;
  document.getElementById('print-assignment').textContent = p.assignment;
  document.getElementById('print-dossier-text').textContent = p.dossier;
  document.getElementById('print-footnote').textContent = p.footnote;

  // Expand form box
  document.querySelector('.form-box').style.borderColor = 'rgba(45,212,191,0.35)';
}

function copyShareText() {
  navigator.clipboard.writeText(window._shareText).then(() => {
    const btn = document.getElementById('btn-copy');
    btn.classList.add('copied');
    btn.innerHTML = `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = `<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy`;
    }, 2000);
  });
}

function printDossier() {
  const fieldName = (document.getElementById('field-name').value || '').trim();
  const printEl = document.getElementById('print-field-name');
  if (fieldName) {
    printEl.textContent = 'Operative Designation: ' + fieldName.toUpperCase();
    printEl.style.display = 'block';
  } else {
    printEl.style.display = 'none';
  }
  window.print();
}

function restart() {
  scores = {ddu:0, dream_eng:0, adventurer:0, field_spec:0, receptive:0, liaison:0, goblin_eng:0, archivist:0};
  currentQ = 0;
  document.getElementById('state-result').style.display = 'none';
  document.getElementById('state-intro').style.display = 'block';
  document.querySelector('.form-box').style.borderColor = '';
  document.getElementById('nl-ok').style.display = 'none';
}

// EXPORT CARD (4:5 for Instagram feed)
// Convert relative image URL to absolute for html2canvas
function getAbsoluteUrl(relPath) {
  const a = document.createElement('a');
  a.href = relPath;
  return a.href;
}

function buildExportCard() {
  const p = window._currentProfile;
  const ref = window._currentRef;
  const v = window._currentVisuals;
  const w = 1080;
  const h = 1350; // 4:5 for feed posts
  const imgUrl = getAbsoluteUrl(v.img);

  // Trim assignment to first 3 sentences for share card
  const assignText = p.assignment.split('. ').slice(0, 3).join('. ') + '.';
  const fieldName = (document.getElementById('field-name').value || '').trim().toUpperCase();

  const card = document.getElementById('export-card');
  card.style.cssText = `position:fixed;left:-9999px;top:0;z-index:-1;width:${w}px;height:${h}px;overflow:hidden;font-family:'Atkinson Hyperlegible Next',Arial,sans-serif;color:#f5f0e8`;

  card.innerHTML = `
    <!-- Hero image: top ~45% -->
    <div style="width:${w}px;height:600px;position:relative;overflow:hidden;background-image:url('${imgUrl}');background-size:cover;background-position:center 30%">
      <div style="position:absolute;inset:0;background:${v.gradient};opacity:0.3"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(to top,#08060f 0%,rgba(8,6,15,0.5) 25%,transparent 50%)"></div>
      <div style="position:absolute;top:40px;left:56px;right:56px">
        <div style="font-family:'IBM Plex Mono',monospace;font-size:16px;font-weight:400;letter-spacing:0.12em;text-transform:uppercase;color:#2dd4bf;opacity:0.85">IBMDN \u2014 Classification Complete</div>
      </div>
      <div style="position:absolute;bottom:40px;left:56px;right:56px;z-index:1">
        <div style="font-family:'IBM Plex Mono',monospace;font-size:17px;font-weight:400;letter-spacing:0.1em;text-transform:uppercase;color:#2dd4bf;margin-bottom:12px">${p.classification}</div>
        <div style="font-family:'Cinzel',serif;font-size:64px;font-weight:400;letter-spacing:0.04em;color:#f5f0e8;line-height:1.08;text-shadow:0 2px 24px rgba(0,0,0,0.5)">${p.title}</div>
        ${fieldName ? `<div style="font-family:'IBM Plex Mono',monospace;font-size:18px;font-weight:400;letter-spacing:0.12em;text-transform:uppercase;color:#5eead4;margin-top:14px;text-shadow:0 1px 10px rgba(0,0,0,0.4)">Field Name: ${fieldName}</div>` : ''}
      </div>
    </div>
    <!-- Content: bottom ~55% -->
    <div style="background:#08060f;padding:40px 56px 0;height:750px;display:flex;flex-direction:column">
      <div style="font-family:'Cinzel',serif;font-size:45px;font-weight:600;color:#f5f0e8;margin-bottom:20px;line-height:1.2">${p.locName}</div>
      <div style="font-size:38px;font-style:italic;color:#d4cfc4;line-height:1.6;margin-bottom:28px">${assignText}</div>
      <div style="font-size:28px;font-style:italic;color:#2dd4bf;line-height:1.55;padding-left:22px;border-left:4px solid rgba(45,212,191,0.4);margin-bottom:auto">${p.footnote}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:24px 0;border-top:1px solid rgba(45,212,191,0.12);margin-top:20px">
        <div style="width:40px;height:40px;opacity:0.4">${SEAL_SVG}</div>
        <div style="text-align:right">
          <div style="font-family:'IBM Plex Mono',monospace;font-size:16px;font-weight:400;letter-spacing:0.08em;text-transform:uppercase;color:#948daa;margin-bottom:6px">Take yours at</div>
          <div style="font-family:'Cinzel',serif;font-size:24px;color:#2dd4bf;letter-spacing:0.08em">helenaflinn.com/clearance</div>
        </div>
      </div>
    </div>
  `;

  return card;
}

// Detect mobile + native share support (desktop Chrome supports share API but we want download there)
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && !window.matchMedia('(pointer:fine)').matches);
const canNativeShare = isMobile && (() => {
  try {
    return navigator.share && navigator.canShare && navigator.canShare({files: [new File([''], 't.png', {type:'image/png'})]});
  } catch(e) { return false; }
})();

// On mobile, swap button text to "Share Image" after DOM loads
window.addEventListener('DOMContentLoaded', () => {
  if (canNativeShare) {
    const label = document.getElementById('btn-download-label');
    const icon = document.getElementById('btn-download-icon');
    if (label) label.textContent = 'Share Image';
    if (icon) icon.innerHTML = '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>';
  }
});

async function renderCard() {
  const card = buildExportCard();
  // Allow background-image to load
  await new Promise(r => setTimeout(r, 500));

  const canvas = await html2canvas(card, {
    scale: 2,
    backgroundColor: '#08060f',
    useCORS: true,
    allowTaint: true,
    logging: false,
    width: 1080,
    height: 1350,
  });
  return canvas;
}

async function shareOrDownload() {
  const btn = document.getElementById('btn-download');
  btn.disabled = true;
  const origHTML = btn.innerHTML;
  btn.querySelector('span').textContent = 'Rendering...';

  try {
    const canvas = await renderCard();

    if (canNativeShare) {
      // Mobile: native share sheet (save to Photos, share to IG, etc.)
      const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
      const file = new File([blob], `ibmdn-${window._currentProfile.slug}.png`, {type: 'image/png'});
      try {
        await navigator.share({
          title: 'IBMDN Classification: ' + window._currentProfile.title,
          text: window._shareText,
          files: [file]
        });
      } catch(e) {
        // User cancelled share — fall back to download
        const link = document.createElement('a');
        link.download = file.name;
        link.href = URL.createObjectURL(blob);
        link.click();
      }
    } else {
      // Desktop: direct download
      const link = document.createElement('a');
      link.download = `ibmdn-${window._currentProfile.slug}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  } catch(e) {
    console.error('Export failed:', e);
  }

  btn.disabled = false;
  btn.innerHTML = origHTML;
}

// HAMBURGER
