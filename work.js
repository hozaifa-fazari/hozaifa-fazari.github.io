/* ============================================================
   WORK PAGE — grid, category nav, lightbox case files
   Loaded only by /work/. Requires projects.js and site.js.

   ASSETS is the one path knob: /work/ sits one level down, so it
   points back up. Nothing else in this file hard-codes a path.
   ============================================================ */
(function(){
'use strict';

var ASSETS = (window.ASSET_BASE || '../') + 'assets/';

/* flatten for lightbox prev/next */
var PROJECTS = [];
SECTIONS.forEach(function(s){
  s.items.forEach(function(p){ p._cat = s.name; PROJECTS.push(p); });
});

var strip = function(s){ return s.replace(/&#\d+;/g,'').replace(/&amp;/g,'&').replace(/<[^>]+>/g,''); };
var pad2  = function(n){ return String(n).padStart(2,'0'); };

/* ============================================================
   BUILD CATEGORY SECTIONS
   Every card is a real <button> with an aria-label.
   ============================================================ */
var cats   = document.getElementById('cats');
var catnav = document.getElementById('catnav');
var gi = 0;

SECTIONS.forEach(function(sec, si){
  var el = document.createElement('section');
  el.className = 'catsec';
  el.id = 'cat-' + sec.id;

  var cards = '';
  sec.items.forEach(function(p){
    var idx = gi++;
    var media = '<img src="' + ASSETS + 'img/' + p.img + '" alt="' + strip(p.title) + '" loading="lazy" decoding="async">';
    if (p.loop){
      media += '<video muted loop playsinline preload="none" data-mp4="' + ASSETS + 'video/' + p.loop +
               '" data-webm="' + ASSETS + 'video/' + p.loop.replace('.mp4','.webm') + '"></video>';
    } else if (p.hoverImg){
      media += '<img class="hoverimg" src="' + ASSETS + 'img/' + p.hoverImg + '" alt="" loading="lazy" decoding="async" style="opacity:0;z-index:2">';
    }
    var ov = (p.span ? '--span:' + p.span + ';' : '') + (p.ar ? '--card-ar:' + p.ar + ';' : '');
    cards +=
      '<button class="card' + (p.loop ? ' has-loop' : '') + '" data-i="' + idx + '"' +
        (ov ? ' style="' + ov + '"' : '') +
        ' aria-label="Open case study: ' + strip(p.title) + '">' +
        '<div class="card__media">' + media +
          '<div class="card__scrim"></div>' +
          (p.flag ? '<span class="card__flag ' + p.flag.c + '">' + p.flag.t + '</span>' : '') +
          '<span class="card__play"><s></s>' + (p.drive ? 'Watch' : 'View case') + '</span>' +
        '</div>' +
        '<div class="card__meta"><h4>' + p.title + '</h4>' +
          '<p><b>' + strip(p.client).split(/[,·]/)[0].trim() + '</b> &#183; ' + p.year + '</p></div>' +
      '</button>';
  });

  el.innerHTML =
    '<div class="catdiv" aria-hidden="true"></div>' +
    '<header class="cathead rv">' +
      '<div>' +
        '<div class="cathead__num"><s></s>' + pad2(si+1) + ' / ' + pad2(SECTIONS.length) + '</div>' +
        '<h3>' + sec.name + '</h3>' +
      '</div>' +
      '<div class="cathead__side">' +
        '<p>' + sec.blurb + '</p>' +
        '<div class="cathead__count">' + sec.items.length + (sec.items.length === 1 ? ' project' : ' projects') + '</div>' +
      '</div>' +
    '</header>' +
    '<div class="cgrid" style="--cols:' + sec.cols + ';--ar:' + sec.ar + '">' + cards + '</div>';

  cats.appendChild(el);

  var a = document.createElement('a');
  a.href = '#cat-' + sec.id;
  a.textContent = strip(sec.short || sec.name);
  a.dataset.target = 'cat-' + sec.id;
  catnav.appendChild(a);
});

var totalEl = document.createElement('span');
totalEl.className = 'total';
totalEl.textContent = PROJECTS.length + ' projects';
catnav.appendChild(totalEl);

/* the reveal observer in site.js runs before these exist — re-scan */
if (window.__observeReveal) window.__observeReveal();

/* ============================================================
   AUTO-MATTE any asset that cannot fill its frame cleanly
   ============================================================ */
function fitCheck(img){
  var frame = img.closest('.card__media');
  if (!frame || !img.naturalWidth) return;
  var r = frame.getBoundingClientRect();
  if (!r.height) return;
  var native = img.naturalWidth / img.naturalHeight;
  var target = r.width / r.height;
  var lost = 1 - Math.min(native, target) / Math.max(native, target);
  frame.classList.toggle('contain', lost > 0.5);   /* >50% cropped away — matte instead */
}
function fitAll(){ document.querySelectorAll('.card__media img:not(.hoverimg)').forEach(fitCheck); }
document.querySelectorAll('.card__media img').forEach(function(im){
  im.complete ? fitCheck(im) : im.addEventListener('load', function(){ fitCheck(im); }, {once:true});
});
window.addEventListener('load', fitAll);
window.addEventListener('resize', function(){ clearTimeout(window._ft); window._ft = setTimeout(fitAll, 150); });

/* ============================================================
   HOVER CROSS-FADE for mockups
   ============================================================ */
document.querySelectorAll('.hoverimg').forEach(function(im){
  var card = im.closest('.card');
  card.addEventListener('mouseenter', function(){ im.style.opacity = 1; });
  card.addEventListener('mouseleave', function(){ im.style.opacity = 0; });
  card.addEventListener('focus',      function(){ im.style.opacity = 1; });
  card.addEventListener('blur',       function(){ im.style.opacity = 0; });
});

/* ============================================================
   HOVER BEFORE/AFTER LOOPS — dual codec, lazy, resilient
   ============================================================ */
document.querySelectorAll('.card.has-loop').forEach(function(card){
  var v = card.querySelector('video');
  var hovering = false;
  function start(){
    hovering = true;
    if (!v.src){
      var h264 = v.canPlayType('video/mp4; codecs="avc1.4D401E"');
      v.src = h264 ? v.dataset.mp4 : v.dataset.webm;
      v.load();
    }
    var p = v.play();
    if (p && p.catch) p.catch(function(){
      v.addEventListener('canplay', function(){ if (hovering) v.play().catch(function(){}); }, {once:true});
    });
  }
  function stop(){ hovering = false; v.pause(); v.currentTime = 0; }
  card.addEventListener('mouseenter', start);
  card.addEventListener('mouseleave', stop);
  card.addEventListener('focus', start);
  card.addEventListener('blur', stop);
});

/* ============================================================
   LIGHTBOX / CASE FILE
   Esc closes. Arrow keys step. Focus is trapped inside and
   returned to the card that opened it.

   Beat 03 is DECISION, not Strategy — the case-study template
   changed sitewide. The data key stays b.strategy.
   ============================================================ */
var modal = document.getElementById('modal');
var inner = document.getElementById('modalInner');
var modalX = document.getElementById('modalX');
var current = -1, lastFocus = null;

var beat = function(n, label, text){
  return '<section><div class="lbl">Beat ' + n + ' &#183; ' + label + ' <s></s></div><p>' + text + '</p></section>';
};

function openCase(i, opener){
  var p = PROJECTS[i]; if (!p) return;
  current = i;
  /* remember where to send focus back to. Prefer the element that
     opened the dialog — a programmatic click leaves activeElement
     on <body>, and focus must still return somewhere sensible. */
  if (!modal.classList.contains('open')){
    lastFocus = opener || document.activeElement;
  }

  var stage;
  if (p.drive){
    stage = '<div class="mstage ' + p.stage + '"><iframe src="' + p.drive +
            '" allow="autoplay; fullscreen" allowfullscreen title="' + strip(p.title) + '"></iframe></div>' +
            '<div class="mstage__note"><span>Streaming via Google Drive &#8212; if the player doesn\'t load, open it directly</span>' +
            '<a class="openbtn" href="' + p.drive.replace('/preview','/view') +
            '" target="_blank" rel="noopener">Watch on Drive &#8599;</a></div>';
  } else {
    stage = '<div class="mstage"><img src="' + ASSETS + 'img/' + p.img + '" alt="' + strip(p.title) + '"></div>' +
            '<div class="mstage__note"><span>' + p.role + '</span><span>' + p.year + '</span></div>';
  }

  var gal = (p.gallery && p.gallery.length)
    ? '<div class="mgallery">' + p.gallery.map(function(g){
        return '<img src="' + ASSETS + 'img/' + g + '" alt="Additional view" loading="lazy">'; }).join('') + '</div>'
    : '';

  inner.innerHTML =
    '<div class="mhead">' +
      '<div class="mhead__t"><div class="cat">' + p._cat + ' &#183; Case File</div>' +
      '<h2 id="mTitle">' + p.title + '</h2></div>' +
      '<div class="cl">Client<b>' + p.client + '</b><b class="yr">' + p.year + '</b></div>' +
    '</div>' +
    stage + gal +
    '<div class="beats">' +
      beat('01','Context',        p.b.context)   +
      beat('02','The constraint', p.b.challenge) +
      beat('03','The decision',   p.b.strategy)  +
      beat('04','The result',     p.b.impact)    +
    '</div>' +
    '<div class="mfoot">' +
      '<div class="tools">' + p.tools.map(function(t){ return '<span>' + t + '</span>'; }).join('') + '</div>' +
      '<div class="mnav">' +
        '<button data-step="-1">&#8592; Prev</button>' +
        '<button data-step="1">Next &#8594;</button>' +
      '</div>' +
    '</div>';

  modal.classList.add('open');
  document.body.classList.add('is-locked');
  modal.scrollTop = 0;
  modalX.focus();
}

function closeCase(){
  modal.classList.remove('open');
  document.body.classList.remove('is-locked');
  inner.innerHTML = '';               /* destroys the iframe so audio stops */
  if (lastFocus) lastFocus.focus();
}

cats.addEventListener('click', function(e){
  var c = e.target.closest('.card'); if (!c) return;
  openCase(+c.dataset.i, c);
});
modalX.addEventListener('click', closeCase);
modal.addEventListener('click', function(e){ if (e.target === modal) closeCase(); });
inner.addEventListener('click', function(e){
  var b = e.target.closest('[data-step]'); if (!b) return;
  openCase((current + (+b.dataset.step) + PROJECTS.length) % PROJECTS.length);
});

var FOCUSABLE = 'a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown', function(e){
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape'){ closeCase(); return; }
  if (e.key === 'ArrowRight'){ var n = inner.querySelector('[data-step="1"]');  if (n) n.click(); return; }
  if (e.key === 'ArrowLeft'){  var p = inner.querySelector('[data-step="-1"]'); if (p) p.click(); return; }
  if (e.key === 'Tab'){
    /* keep focus inside the dialog, but let it cycle properly */
    var items = [modalX].concat([].slice.call(inner.querySelectorAll(FOCUSABLE)));
    if (!items.length) return;
    var i = items.indexOf(document.activeElement);
    e.preventDefault();
    var next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1)
                          : (i === items.length - 1 ? 0 : i + 1);
    items[next].focus();
  }
});

/* ============================================================
   CATEGORY SCROLL-SPY — highlights the section you are in
   ============================================================ */
var navLinks = [].slice.call(catnav.querySelectorAll('a'));
var catEls = navLinks.map(function(a){ return document.getElementById(a.dataset.target); });
window.__onScrollExtra = function(){
  var cAct = -1;
  catEls.forEach(function(s, i){ if (s && s.offsetTop <= window.scrollY + 200) cAct = i; });
  navLinks.forEach(function(a, i){ a.classList.toggle('on', i === cAct); });
};
window.__onScrollExtra();

})();
