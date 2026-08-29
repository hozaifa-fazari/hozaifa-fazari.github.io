/* ============================================================
   HOZAIFA FAZARI — SHARED BEHAVIOUR
   Loaded by every page with a plain <script>. No build step.

   Everything here animates opacity or transform only, on the one
   easing curve, at one of the four durations in the ladder.
   Every element it touches is optional — a page that does not
   contain it is simply skipped.
   ============================================================ */
(function(){
'use strict';

var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------
   NAV — solid background once the page has moved
   ------------------------------------------------------------ */
var navEl = document.getElementById('nav');

/* ------------------------------------------------------------
   TIMECODE RAIL — /work only. Absent elsewhere.
   Scroll progress drives transform, never height or width.
   ------------------------------------------------------------ */
var railFill = document.getElementById('railFill');
var railHead = document.getElementById('railHead');
var railBar  = document.getElementById('railbarFill');
var tcEl     = document.getElementById('tc');
var marks    = document.getElementById('railMarks');
var clips = [].slice.call(document.querySelectorAll('[data-clip]'));
var markEls = [];

if (marks && clips.length){
  clips.forEach(function(s){
    var a = document.createElement('a');
    a.className = 'rail__mark';
    a.href = '#' + (s.id || 'top');
    a.innerHTML = '<span>' + s.dataset.clip + '</span>';
    marks.appendChild(a);
  });
  markEls = [].slice.call(marks.children);
}

var TOTAL_FRAMES = 24 * 240;
function pad(n){ return String(n).padStart(2,'0'); }

function onScroll(){
  var h = document.documentElement.scrollHeight - window.innerHeight;
  var prog = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;

  if (railFill) railFill.style.transform = 'scaleY(' + prog + ')';
  if (railHead) railHead.style.top = (prog * 100) + '%';
  if (railBar)  railBar.style.transform = 'scaleX(' + prog + ')';

  if (tcEl){
    var f = Math.floor(prog * TOTAL_FRAMES);
    tcEl.textContent = '00:' + pad(Math.floor(f / 1440)) + ':' + pad(Math.floor(f / 24) % 60) + ':' + pad(f % 24);
  }
  if (navEl) navEl.classList.toggle('stuck', window.scrollY > 40);

  if (markEls.length){
    var docH = document.documentElement.scrollHeight;
    clips.forEach(function(s, i){ markEls[i].style.top = ((s.offsetTop / docH) * 100) + '%'; });
    var mid = window.scrollY + window.innerHeight * 0.4;
    var act = 0;
    clips.forEach(function(s, i){ if (s.offsetTop <= mid) act = i; });
    markEls.forEach(function(m, i){ m.classList.toggle('on', i === act); });
  }

  if (window.__onScrollExtra) window.__onScrollExtra();
}
window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('resize', onScroll);
onScroll();

/* ------------------------------------------------------------
   REVEAL — sections in at 700ms, groups stagger at 60ms
   ------------------------------------------------------------ */
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if (!en.isIntersecting) return;
    var el = en.target;
    el.classList.add('in');

    /* stagger the children of a group, 60ms apart */
    var group = el.dataset.stagger ? el.querySelectorAll(el.dataset.stagger) : null;
    if (group && group.length){
      [].forEach.call(group, function(c, k){
        c.style.transitionDelay = (k * 60) + 'ms';
        c.classList.add('in');
      });
    }

    if (el.id === 'skills'){
      [].forEach.call(el.querySelectorAll('.bar i'), function(b, k){
        b.style.transitionDelay = (k * 60) + 'ms';
        b.style.transform = 'scaleX(' + (Number(b.dataset.w) / 100) + ')';
      });
    }
    io.unobserve(el);
  });
}, {threshold:.12, rootMargin:'0px 0px -8% 0px'});

function observeAll(){
  document.querySelectorAll('.rv:not(.in), .card:not(.in), .case-card:not(.in), #skills').forEach(function(el){ io.observe(el); });
}
observeAll();
window.__observeReveal = observeAll;

/* ------------------------------------------------------------
   HERO — a cut-in, not a fade. 1000ms, staggered 60ms.
   ------------------------------------------------------------ */
document.querySelectorAll('.hero__lines .ln i').forEach(function(el, i){
  if (reduce){ el.style.transform = 'none'; return; }
  el.style.transition = 'transform 1000ms var(--ease) ' + (150 + i * 60) + 'ms';
  requestAnimationFrame(function(){ el.style.transform = 'translateY(0)'; });
});

/* ------------------------------------------------------------
   REEL — explicit play. Muted by default. Never autoplay with sound.
   ------------------------------------------------------------ */
document.querySelectorAll('[data-reel]').forEach(function(frame){
  var btn = frame.querySelector('.reel__play');
  var vid = frame.querySelector('video');
  if (!btn || !vid) return;
  btn.addEventListener('click', function(){
    btn.hidden = true;
    vid.controls = true;
    vid.muted = false;
    var p = vid.play();
    if (p && p.catch) p.catch(function(){ vid.muted = true; vid.play().catch(function(){}); });
  });
});

/* ------------------------------------------------------------
   PROCESS VIDEOS — inline, muted, controls, never autoplay
   ------------------------------------------------------------ */
document.querySelectorAll('video[data-dual]').forEach(function(v){
  var canH264 = v.canPlayType('video/mp4; codecs="avc1.4D401E"');
  var src = canH264 ? v.dataset.mp4 : v.dataset.webm;
  if (src && !v.querySelector('source')) v.src = src;
});

})();
