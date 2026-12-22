import './style.css';
import { services, projects, packages, faqs, socials } from './data';
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = (s: string) => document.querySelectorAll<HTMLElement>(s);
const list = (s: string) => `<ul>${s.split('|').map(i => `<li>${i}</li>`).join('')}</ul>`;
const ext = 'target="_blank" rel="noopener"';
const wa = (m: string) => `https://wa.me/917666136073?text=${encodeURIComponent(m)}`;

$('#serviceList').innerHTML = services.map(([t,d,f],i) => `<article class="card"><span class="serif">0${i+1}</span><h3>${t}</h3><p>${d}</p>${list(f)}<a class="link" href="#contact">Let’s Discuss</a></article>`).join('');
$('#heroArt').innerHTML = projects.map(([t,,,url,img]) => `<a href="${url}" ${ext}><img src="./art/${img}.${img === 'larya' ? 'jpg' : 'svg'}" alt="${t}"></a>`).join('');
$('#workList').innerHTML = projects.map(([t,c,d,url,img]) => `<article class="project"><a class="shot" href="${url}" ${ext} aria-label="Open ${t}"><img src="./art/${img}.${img === 'larya' ? 'jpg' : 'svg'}" alt="${t} design mockup" loading="lazy"></a><div><p class="tag">${c}</p><small class="note">Design mockup, not a screenshot of the live site.</small><h3>${t}</h3><p>${d}</p><a class="btn magnetic" href="${url}" ${ext}>View Live Website</a></div></article>`).join('');
$('#priceList').innerHTML = packages.map((p,i) => `<article class="card ${i===1?'popular':''}">${i===1?'<b class="badge">MOST POPULAR</b>':''}<h3>${p.name}</h3><p>${p.service}</p><p class="price" data-i="${i}" aria-live="polite">${p.inr}</p>${list(p.items)}<a class="btn" href="${wa(`Hello Blooms Studio, I am interested in the ${p.name} package.`)}" ${ext}>${p.cta}</a></article>`).join('');
$('#faqList').innerHTML = faqs.map(([q,a]) => `<details name="faq"><summary>${q}</summary><p>${a}</p></details>`).join('');
$('#social').innerHTML = socials.map(([n,u,p]) => `<a href="${u}" ${ext} aria-label="${n}"><svg viewBox="0 0 24 24">${p}</svg></a>`).join('');

// Currency toggle: separate regional rates, not conversions
$$('[data-cur]').forEach(b => b.addEventListener('click', () => {
  const cur = b.dataset.cur as 'inr' | 'usd';
  $$('[data-cur]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  $$('.price').forEach(e => e.textContent = packages[Number(e.dataset.i)][cur]);
}));

// Mobile menu
const menu = $('#menu'), nav = $('#nav');
const setMenu = (open: boolean) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

// Contact form: validates, then opens email or WhatsApp. No server involved.
const form = $<HTMLFormElement>('#form');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.querySelectorAll<HTMLInputElement>('input,textarea').forEach(f => f.value = f.value.trim());
  if (!form.reportValidity()) return;
  const d = Object.fromEntries(new FormData(form)) as Record<string,string>;
  const body = `Name: ${d.name}\nEmail: ${d.email}\nBusiness: ${d.business || '-'}\nProject: ${d.type}\nBudget: ${d.budget}\n\n${d.details}`;
  if ((e.submitter as HTMLButtonElement | null)?.value === 'wa') window.open(wa(body), '_blank', 'noopener');
  else location.href = `mailto:rajesvaree728@gmail.com?subject=${encodeURIComponent('Project enquiry from ' + d.name)}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = 'Your message is not sent yet. Press send in the app that opens. If nothing opens, email rajesvaree728@gmail.com.';
});

// Motion, skipped for reduced-motion users
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }));
  $$('h2,.project').forEach(el => { el.classList.add('reveal'); io.observe(el); });
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX-r.x-r.width/2)*.12}px ${(e.clientY-r.y-r.height/2)*.2}px`; });
    b.addEventListener('pointerleave', () => b.style.translate = '');
  });
  addEventListener('scroll', () => $('.hero h1 span').style.translate = `${Math.min(scrollY*.08, 30)}px`, { passive: true });
}
