const $ = q => document.querySelector(q);
const services = [...document.querySelectorAll('.service')];
const menu = $('#menu'), menuButton = $('#hamburger'), dialog = $('dialog[aria-labelledby="service-title"]');
const credits = $('#font-credits');
$('.credit').onclick = () => credits.showModal();
function toggleMenu(open) {
  menu.classList.toggle('open',open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.onclick = () => toggleMenu(!menu.classList.contains('open'));
document.addEventListener('click',e => { if(!menuButton.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && menu.classList.contains('open')) { toggleMenu(false); menuButton.focus(); }
});
$('.all').onclick = () => {
  const expanded = $('#extra').hidden;
  $('#extra').hidden = !expanded;
  $('.all').setAttribute('aria-expanded',String(expanded));
  $('.all span').innerHTML = expanded ? 'Show fewer' : 'View all<small> services</small>';
  if(expanded) {
    $('#extra .service').focus({preventScroll:true});
    $('#extra').scrollIntoView({block:'center'});
  }
};
const offerings = {
  web: [
    "Plan a new website or give an existing one a clearer layout. I start with what visitors need to find and the action you want them to take.",
    "Sitemaps, page layouts, and clickable wireframes",
    "Responsive landing pages and WordPress websites",
    "Mobile usability, navigation, and contact form testing"
  ],
  report: [
    "Choose the questions you want your data to answer. I'll build reports around those questions and highlight what changed, why it matters, and what to try next.",
    "Website and campaign tracking checks",
    "Dashboards for traffic, engagement, and conversions",
    "Recurring reports with trends and practical recommendations"
  ],
  automation: [
    "Tell me which tasks take up too much of your day. I'll map the steps, connect your tools, and keep you in control of the decisions that need a human review.",
    "Workflow reviews and recommendations",
    "Automatic data transfers, task assignments, and reminders",
    "Testing for missing or duplicate records and a guide for your team"
  ],
  seo: [
    "I'll check what might be keeping your pages out of search results and prioritize the fixes that matter most to your site.",
    "Crawl and indexing checks",
    "Broken links, redirects, and page structure fixes",
    "Page titles, descriptions, and internal linking improvements"
  ],
  social: [
    "I'll help you decide what to post, when to share it, and how to tell whether it's reaching the right people.",
    "Content themes and publishing calendars",
    "Caption writing and ideas for short videos",
    "Organic and paid performance reviews"
  ],
  video: [
    "I'll shape your raw footage into a short story that makes sense even when someone watches with the sound off.",
    "Footage selection, trimming, and pacing",
    "On-screen text, timed captions, and cover frames",
    "Vertical, square, and landscape exports for your channels"
  ]
};
let current = 0;
function displayService(index) {
  current = index;
  const card = services[index];
  const [lead, ...items] = offerings[card.dataset.id];
  const title = card.querySelector('.service-name').textContent;
  $('#service-title').textContent = title;
  $('#overview').textContent = lead;
  $('#scope').replaceChildren(...items.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  $('.dialog-end a').href = 'mailto:' + $('.address a').textContent + '?subject=' + encodeURIComponent(title + ' inquiry');
  if(!dialog.open) dialog.showModal();
  $('#close').focus({preventScroll:true});
  dialog.scrollTop=0;
}
services.forEach((card,index)=>card.onclick=()=>displayService(index));
$('#close').onclick=()=>dialog.close();
$('#next').onclick=()=>displayService((current+1)%services.length);
dialog.onclick=credits.onclick=e=>{
  const panel=e.currentTarget;
  if(e.target!==panel)return;
  const b=panel.getBoundingClientRect();
  if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)panel.close();
};
let timer;
$('#copyEmail').onclick=async()=>{
  const link=$('.address a');
  try {
    await navigator.clipboard.writeText(link.textContent);
    $('#feedback').textContent='Email copied';
  } catch {
    const range=document.createRange();range.selectNodeContents(link);
    window.getSelection().removeAllRanges();window.getSelection().addRange(range);
    $('#feedback').textContent='Address selected. Use Copy to save it.';
  }
  clearTimeout(timer);timer=setTimeout(()=>$('#feedback').textContent='',3600);
};
