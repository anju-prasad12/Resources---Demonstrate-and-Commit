(function(){
  'use strict';

  var GROUPS = [
    { id:'present', title:'Present and explain your work',
      intro:'Practise speaking to a reviewer: explain the task first, show the method, and use your body language and visuals well.' },
    { id:'answer', title:'Answer questions honestly',
      intro:'Learn to take questions and criticism calmly, and to say clearly what you checked and what you do not know yet.' },
    { id:'account', title:'Keep the method accountable',
      intro:'See why a person stays responsible for an AI method, and why checking it is not a one-time job.' },
    { id:'plan', title:'Set goals and keep practising',
      intro:'Turn your 90-day plan into a real habit with clear goals and review dates.' }
  ];

  var R = [
    { g:'present',
      title:'Developing Soft Skills and Personality (video lectures)',
      by:'NPTEL · IIT Kanpur · Prof. T. Ravichandran',
      langs:['English'], format:'Video lectures, 8 weeks', level:'Beginner', time:'About 2 hours for the lectures below', signup:false,
      why:'Three short lectures on presentation skills: being professional, body language and using visuals. They help you explain your method to a new reviewer in a calm, clear way.',
      tip:'<b>Watch:</b> lectures 44, 45 and 46 (presentation skills). Also watch lecture 2 (planning and goal-setting) before you write your 90-day plan. You can watch without an account. The course books are also offered in Hindi.',
      links:[{t:'Open the course', u:'https://nptel.ac.in/courses/109104107'}] },

    { g:'present',
      title:'Employability Skills student workbook (Hindi)',
      by:'DGT and NIMI, Ministry of Skill Development · Bharat Skills',
      langs:['Hindi'], format:'PDF workbook, 60 hours', level:'Beginner', time:'About 45 minutes for module 5', signup:false,
      why:'The ITI Employability Skills workbook in Hindi. Module 5 covers spoken and non-verbal communication and effective speaking, so Hindi readers can practise the same skills.',
      tip:'<b>Read:</b> module 5, Communication Skills. It is a large PDF, so download it on Wi-Fi if you can.',
      links:[{t:'Open the Hindi PDF', u:'https://bharatskills.gov.in/pdf/E_Books/CTS/ES/Hindi/ES_60_Hour%20module_Hindi.pdf'}] },

    { g:'answer',
      title:'Employability Skills student workbook, Part 1 (English)',
      by:'DGT and NIMI, Ministry of Skill Development · Bharat Skills',
      langs:['English'], format:'PDF workbook, 62 hours', level:'Beginner', time:'About 20 minutes for lesson 5.9', signup:false,
      why:'Lesson 5.9, Handling Criticism, shows how to listen to hard feedback without getting defensive. This helps when a reviewer questions your evidence or your limits.',
      tip:'<b>Read:</b> lesson 5.9 Handling Criticism, in module 5 Communication Skills. Large PDF: use Wi-Fi if you can.',
      links:[{t:'Open the PDF', u:'https://bharatskills.gov.in/pdf/E_Books/CTS/ES/English/ES_Part_1_62%20hour_English.pdf'}] },

    { g:'answer',
      title:'Reduce hallucinations',
      by:'Anthropic (Claude Platform Docs)',
      langs:['English'], format:'Web page', level:'Going deeper', time:'About 15 minutes', signup:false,
      why:'It explains why an AI tool can sound sure and still be wrong. It suggests letting the tool say “I don’t know” and checking each claim against a source. Use the same habit in your answers: say what the tool made, what you checked, and what is still uncertain.',
      tip:'<b>Read:</b> the basic strategies at the top. Skip the parts written for programmers.',
      links:[{t:'Open the page', u:'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'}] },

    { g:'account',
      title:'Responsible AI for All, Part 2: Operationalizing Principles',
      by:'NITI Aayog · August 2021',
      langs:['English'], format:'PDF report, about 40 pages', level:'Going deeper', time:'About 30 minutes for the parts below', signup:false,
      why:'Part 1 of this report was in the 4.1 resources. Part 2 says responsible AI “cannot be a one-time activity” and must continue through the life of the system. That is why your 90-day plan has review dates.',
      tip:'<b>Read:</b> the parts on human oversight and on grievance and feedback. You do not need the rest.',
      links:[{t:'Open the PDF', u:'https://niti.gov.in/sites/default/files/2021-08/Part2-Responsible-AI-12082021.pdf'}] },

    { g:'account',
      title:'India AI Governance Guidelines (explainer)',
      by:'Press Information Bureau, Government of India · 15 February 2026',
      langs:['English'], format:'PDF explainer, about 10 pages', level:'Going deeper', time:'About 20 minutes', signup:false,
      why:'India’s national AI guidelines rest on seven principles, called sutras. Three of them match your Rulebook: People First, Accountability, and Understandable by Design.',
      tip:'<b>Read:</b> the list of seven sutras. The press release links to the full guidelines if you want more.',
      links:[
        {t:'Open the explainer PDF', u:'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026215790801.pdf'},
        {t:'Read the press release', u:'https://pib.gov.in/PressReleasePage.aspx?PRID=2186639'}
      ] },

    { g:'account',
      title:'India AI Governance Guidelines: explainer in Hindi',
      by:'Press Information Bureau, Government of India · 15 February 2026',
      langs:['Hindi'], format:'PDF explainer', level:'Going deeper', time:'About 20 minutes', signup:false,
      why:'The same government explainer, written in Hindi, for learners who read Hindi more easily. It describes the seven principles for safe and trusted AI.',
      tip:'<b>Read:</b> the list of seven sutras.',
      links:[{t:'Open the Hindi PDF', u:'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026216791701.pdf'}] },

    { g:'plan',
      title:'Employability Skills: Career Development and Goal Setting',
      by:'DGT and NIMI, Ministry of Skill Development · Bharat Skills',
      langs:['English'], format:'PDF workbook, 60 hours', level:'Beginner', time:'About 30 minutes for lesson 9.5', signup:false,
      why:'Lesson 9.5, Setting Goals for Your Career, helps you write goals you can check. Use it to make your 90-day plan specific: what you will do, how often, and how you will know it worked.',
      tip:'<b>Read:</b> lesson 9.5 in module 9. Lessons 5.1 to 5.6 on communication are also useful. Large PDF: use Wi-Fi if you can.',
      links:[{t:'Open the PDF', u:'https://bharatskills.gov.in/pdf/E_Books/CTS/ES/English/ES_60Hour_module_English.pdf'}] }
  ];

  /* ---------- icons ---------- */
  function svg(p){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'; }
  var IC = {
    ext:   svg('<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    web:   svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>'),
    pdf:   svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>'),
    video: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'),
    lang:  svg('<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    lvl:   svg('<path d="M4 20V14M10 20V9M16 20V4"/>'),
    open:  svg('<path d="M20 6L9 17l-5-5"/>'),
    key:   svg('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'),
    mark:  svg('<path d="M6 3h12v18l-6-4-6 4z"/>'),
    look:  svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')
  };
  var GROUP_C = { present:'royal', answer:'teal', account:'pink', plan:'gold' };

  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  var $ = function(id){ return document.getElementById(id); };
  var $$ = function(sel){ return [].slice.call(document.querySelectorAll(sel)); };

  function fmtIcon(f){
    f = f.toLowerCase();
    if(f.indexOf('video')>-1) return {ic:IC.video, k:'video', t:'Video'};
    if(f.indexOf('pdf')>-1) return {ic:IC.pdf, k:'pdf', t:'PDF'};
    return {ic:IC.web, k:'web', t:'Web'};
  }

  /* ---------- saved (bookmarks) ---------- */
  var SAVE_KEY = 'res-demonstrate-commit-saved';
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem(SAVE_KEY)||'{}') || {}; }catch(e){ saved = {}; }

  /* ---------- render resource cards ---------- */
  GROUPS.forEach(function(g){
    var intro = document.querySelector('[data-intro="'+g.id+'"]');
    if(intro) intro.textContent = g.intro;
    var host = $('grp-'+g.id);
    if(!host) return;
    var html = '';
    R.forEach(function(r, idx){
      if(r.g!==g.id) return;
      var f = fmtIcon(r.format);
      var access = r.signup===false ? '<li class="open">'+IC.open+'Free, no sign-up</li>' :
                   r.signup==='some' ? '<li class="some">'+IC.key+'Free, sign-up for certificate</li>' : '<li class="some">'+IC.key+'Free, sign-up needed</li>';
      var lvl = r.level==='Beginner' ? 'beg' : 'deep';
      html += '<article class="res" data-i="'+idx+'" data-langs="'+r.langs.join(',')+'" data-signup="'+(r.signup===false?'no':'yes')+'">'+
        '<div class="res-head">'+
          '<span class="fmt fmt-'+f.k+'" title="'+f.t+'">'+f.ic+'</span>'+
          '<div class="res-title"><h3>'+esc(r.title)+'</h3><p class="by">'+esc(r.by)+'</p></div>'+
          '<button type="button" class="bm" data-save="'+idx+'" aria-pressed="false" aria-label="Save for later: '+esc(r.title)+'">'+IC.mark+'</button>'+
        '</div>'+
        '<ul class="tags" aria-label="Details">'+
          r.langs.map(function(l){return '<li class="lang">'+IC.lang+esc(l)+'</li>';}).join('')+
          '<li>'+f.ic+esc(r.format)+'</li>'+
          '<li class="lvl '+lvl+'">'+IC.lvl+esc(r.level)+'</li>'+
          '<li>'+IC.clock+esc(r.time)+'</li>'+access+
        '</ul>'+
        '<p class="why">'+esc(r.why)+'</p>'+
        '<p class="tip"><span class="tip-ic">'+IC.look+'</span><span>'+r.tip+'</span></p>'+
        '<div class="links">'+r.links.map(function(l){
          return '<a class="go" href="'+esc(l.u)+'" target="_blank" rel="noopener noreferrer">'+esc(l.t)+IC.ext+'<span class="sr"> (opens in a new tab)</span></a>';
        }).join('')+'</div>'+
      '</article>';
    });
    html += '<p class="empty" hidden>'+IC.key+'<span>No resource on this topic is in this language. Choose “All” on the first slide to see them.</span></p>';
    host.innerHTML = html;
  });

  /* ---------- topic jump tiles ---------- */
  $('topicNav').innerHTML = GROUPS.map(function(g,i){
    var n = R.filter(function(r){return r.g===g.id;}).length;
    var icon = document.querySelector('#g-'+g.id).parentNode.querySelector('.num').innerHTML;
    return '<li><button type="button" class="plan-link c-'+GROUP_C[g.id]+'" data-goto="'+(i+1)+'">'+
      '<span class="pi">'+icon+'</span>'+
      '<span class="pt">'+esc(g.title)+'</span>'+
      '<span class="pc" data-count="'+g.id+'">'+n+' resource'+(n===1?'':'s')+'</span>'+
    '</button></li>';
  }).join('');

  /* ---------- stats ---------- */
  $('stTotal').textContent = R.length;
  $('stOpen').textContent = R.filter(function(r){return r.signup===false;}).length;
  var langs = {}; R.forEach(function(r){ r.langs.forEach(function(l){ langs[l]=1; }); });
  $('stLangs').textContent = Object.keys(langs).length;

  /* ---------- filters (language) ---------- */
  var lang = 'all';
  var langBtns = $$('#langSeg [data-lang]');
  try{ var savedF = JSON.parse(localStorage.getItem('res-demonstrate-commit-filter')||'{}'); if(savedF.lang) lang = savedF.lang; }catch(e){}

  function apply(){
    var shown = 0;
    langBtns.forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.lang===lang); });
    $$('.res').forEach(function(a){
      var ok = lang==='all' || a.dataset.langs.split(',').indexOf(lang)>-1;
      a.hidden = !ok; if(ok) shown++;
    });
    GROUPS.forEach(function(g){
      var host = $('grp-'+g.id);
      var n = host.querySelectorAll('.res:not([hidden])').length;
      host.querySelector('.empty').hidden = n>0;
      var pc = document.querySelector('[data-count="'+g.id+'"]');
      if(pc) pc.textContent = n+' resource'+(n===1?'':'s');
    });
    var c = $('count');
    c.textContent = shown ? 'Showing '+shown+' of '+R.length+' resources.' : 'No resources match. Choose “All” to see them all.';
    try{ localStorage.setItem('res-demonstrate-commit-filter', JSON.stringify({lang:lang})); }catch(e){}
  }
  langBtns.forEach(function(b){ b.addEventListener('click', function(){ lang = b.dataset.lang; apply(); }); });
  apply();

  /* ---------- bookmarks ---------- */
  function renderSaved(){
    var keys = Object.keys(saved).filter(function(k){ return saved[k] && R[k]; });
    $('savedNum').textContent = keys.length;
    $$('[data-save]').forEach(function(b){
      var on = !!saved[b.dataset.save];
      b.setAttribute('aria-pressed', on);
      b.closest('.res').classList.toggle('is-saved', on);
    });
    var list = $('savedList');
    if(!keys.length){
      list.innerHTML = '<li class="none">'+IC.mark+'<span>Nothing saved yet. Go back to a topic and tap the bookmark on a card you want to come back to.</span></li>';
      return;
    }
    list.innerHTML = keys.map(function(k){
      var r = R[k];
      return '<li class="c-'+GROUP_C[r.g]+'">'+fmtIcon(r.format).ic+
        '<a href="'+esc(r.links[0].u)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'<span class="sr"> (opens in a new tab)</span></a>'+
        '<span class="t">'+esc(r.time)+'</span></li>';
    }).join('');
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-save]');
    if(!b) return;
    var k = b.dataset.save;
    if(saved[k]) delete saved[k]; else saved[k] = 1;
    try{ localStorage.setItem(SAVE_KEY, JSON.stringify(saved)); }catch(err){}
    renderSaved();
  });
  renderSaved();

  /* ---------- slide deck: cover + Back / Next paging ---------- */
  var cover = $('cover'), deck = $('deck'), deckFoot = $('deckFoot'), topbar = $('topbar');
  var pages = $$('#deck > .page');
  var backBtn = $('backBtn'), nextBtn = $('nextBtn'), deckCount = $('deckCount'), topFill = $('topFill'), dots = $('dots');
  var cur = 0;

  dots.innerHTML = pages.map(function(){ return '<i></i>'; }).join('');
  var dotEls = [].slice.call(dots.children);

  function showPage(i){
    cur = Math.max(0, Math.min(pages.length-1, i));
    pages.forEach(function(p,idx){ p.hidden = idx!==cur; });
    dotEls.forEach(function(d,idx){ d.className = idx<cur ? 'past' : (idx===cur ? 'on' : ''); });
    backBtn.disabled = false;
    var last = cur===pages.length-1;
    nextBtn.hidden = last;
    nextBtn.querySelector('.label').textContent = cur===pages.length-2 ? 'Finish' : 'Next';
    deckCount.textContent = (cur+1)+' / '+pages.length;
    topFill.style.width = ((cur+1)/pages.length*100)+'%';
    window.scrollTo(0,0);
  }

  function openDeck(i){
    cover.hidden = true; deck.hidden = false; deckFoot.hidden = false; topbar.hidden = false;
    showPage(i||0);
  }
  function closeDeck(){
    deck.hidden = true; deckFoot.hidden = true; topbar.hidden = true; cover.hidden = false; window.scrollTo(0,0);
  }

  $('startBtn').addEventListener('click', function(){ openDeck(0); });
  backBtn.addEventListener('click', function(){ if(cur===0) closeDeck(); else showPage(cur-1); });
  nextBtn.addEventListener('click', function(){ showPage(cur+1); });
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-goto]');
    if(b) openDeck(parseInt(b.dataset.goto,10));
  });
  $('restartBtn').addEventListener('click', closeDeck);
  $('savedChip').addEventListener('click', function(){ openDeck(pages.length-1); });

  document.addEventListener('keydown', function(e){
    if(deck.hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if(e.key==='ArrowRight' && cur<pages.length-1) showPage(cur+1);
    if(e.key==='ArrowLeft' && cur>0) showPage(cur-1);
  });
})();
