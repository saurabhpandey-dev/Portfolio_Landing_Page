const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

$('#yr').textContent = new Date().getFullYear();

/* mobile menu */
$('#burger').onclick = () => $('#menu').classList.toggle('open');
document.querySelectorAll('#menu a').forEach(a => a.onclick = () => $('#menu').classList.remove('open'));

/* toast, copy, share */
function toast(t) {
  const e = $('#toast');
  e.textContent = t;
  e.classList.add('on');
  setTimeout(() => e.classList.remove('on'), 2000);
}
function copyLink() {
  navigator.clipboard.writeText(location.href).then(() => toast('Link copied!')).catch(() => toast('Could not copy'));
}
function sharePage() {
  if (navigator.share) navigator.share({ title: 'Saurabh G. Pandey', text: 'Check out my portfolio', url: location.href }).catch(() => {});
  else copyLink();
}

/* rotating word in hero */
const words = ['AWS', 'CCNA networking', 'Linux & Bash', 'Docker', 'DevOps'];
let wi = 0;
const rot = $('#rot');
setInterval(() => {
  rot.classList.add('out');
  setTimeout(() => {
    wi = (wi + 1) % words.length;
    rot.textContent = words[wi];
    rot.classList.remove('out');
  }, 350);
}, 2400);

/* soft cursor glow */
const glow = $('#glow');
window.addEventListener('pointermove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

/* about photo stack (note counting slide) */
const stack = $('#photoStack');
if (stack) {
  let isAnimating = false;

  function nextPhoto() {
    if (isAnimating) return;
    const cards = stack.querySelectorAll('.photo-card');
    if (cards.length <= 1) return;

    isAnimating = true;
    const topCard = cards[0];
    topCard.classList.add('is-flipping');

    setTimeout(() => {
      topCard.classList.remove('is-flipping');
      stack.appendChild(topCard);
      isAnimating = false;
    }, 450);
  }

  stack.addEventListener('click', nextPhoto);

  let autoSlide = setInterval(nextPhoto, 3500);
  stack.addEventListener('mouseenter', () => clearInterval(autoSlide));
  stack.addEventListener('mouseleave', () => {
    autoSlide = setInterval(nextPhoto, 2000);
  });
}

/* lab tabs + copy buttons */
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#tabs button, .pane').forEach(e => e.classList.remove('on'));
  b.classList.add('on');
  $('#p-' + b.dataset.t).classList.add('on');
});
document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
  navigator.clipboard.writeText(b.closest('.code').querySelector('pre').innerText)
    .then(() => toast('Copied!')).catch(() => {});
});

/* GitHub repos with static fallback */
const fallback = () => {
  const list = [
    ['Portfolio_Landing_Page', 'Personal portfolio built with HTML, CSS and JavaScript.', 'HTML'],
    ['email-simulator-python', 'Email simulation using Python OOP concepts.', 'Python']
  ];
  $('#repos').innerHTML = list.map(r =>
    `<a class="card repo" href="https://github.com/saurabhpandey-dev/${r[0]}" target="_blank" rel="noopener"><h3>${r[0]}</h3><p class="org">${r[1]}</p><div class="meta"><span>${r[2]}</span></div></a>`
  ).join('') + '<a class="card repo" href="https://github.com/saurabhpandey-dev" target="_blank" rel="noopener"><h3>View all →</h3><p class="org">More repositories on GitHub.</p></a>';
};
fetch('https://api.github.com/users/saurabhpandey-dev/repos?sort=updated&per_page=6')
  .then(r => { if (!r.ok) throw 0; return r.json(); })
  .then(list => {
    if (!list.length) return fallback();
    $('#repos').innerHTML = list.map(r =>
      `<a class="card repo" href="${esc(r.html_url)}" target="_blank" rel="noopener"><h3>${esc(r.name)}</h3><p class="org">${esc(r.description || 'No description yet.')}</p><div class="meta"><span>${esc(r.language || '·')}</span><span>★ ${r.stargazers_count}</span><span>⑂ ${r.forks_count}</span></div></a>`
    ).join('');
  })
  .catch(fallback);

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));