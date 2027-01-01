'use strict';
const $ = selector => document.querySelector(selector);
const menu = $('#menu');
const menuButton = $('#hamburger');
const all = $('.all');
const extra = $('#extra');
const services = [...document.querySelectorAll('.service')];
const dialog = $('dialog');

function toggleMenu(open) {
  menu.classList.toggle('open',open);
  menuButton.setAttribute('aria-expanded',String(open));
}
menuButton.hidden = false;
menuButton.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
document.addEventListener('click',e => {
  if (!menuButton.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!menu.contains(e.target) && e.target !== menuButton) toggleMenu(false);
});
document.documentElement.classList.add('enhanced');

let current = 0;
function displayService(index) {
  current = index;
  const card = services[index];
  const title = card.querySelector('h3').textContent;
  const heading = document.createElement('h2');
  heading.id = 'service-title';
  heading.textContent = title;
  const subtitle = document.createElement('h3');
  subtitle.textContent = 'What I can help with';
  const scope = card.querySelector('ul').cloneNode(true);
  scope.id = 'scope';
  $('.service-body').replaceChildren(heading,card.querySelector('.service-info p').cloneNode(true),subtitle,scope);
  dialog.setAttribute('aria-label', title);
  const link = $('.dialog-end a');
  link.href = 'mailto:' + $('.address a').textContent + '?subject=' + encodeURIComponent(title + ' inquiry');
  link.setAttribute('aria-label', 'Email me about ' + title);
  if (!dialog.open) dialog.showModal();
  $('#close').focus({preventScroll:true});
  dialog.scrollTop=0;
}

if (typeof dialog.showModal === 'function') {
  services.forEach((card,index) => {
    const heading = card.querySelector('h3');
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-describedby',card.querySelector('.description').id);
    button.textContent = heading.textContent;
    button.addEventListener('click', () => displayService(index));
    heading.replaceChildren(button);
    card.querySelector('.service-info').hidden = true;
  });
  $('#close').onclick = () => dialog.close();
  $('#next').onclick = () => displayService((current+1)%services.length);
  dialog.addEventListener('close', () => $('.service-body').replaceChildren());
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const b=dialog.getBoundingClientRect();
    if (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) dialog.close();
  };
}

extra.hidden = true;
all.hidden = false;
all.onclick = () => {
  const expanded = extra.hidden;
  extra.hidden = !expanded;
  all.setAttribute('aria-expanded',String(expanded));
  all.setAttribute('aria-label',expanded ? 'Show fewer services' : 'View all services');
  all.querySelector('span').innerHTML = expanded ? 'Show fewer' : 'View all<small> services</small>';
  if (expanded) {
    const first = extra.querySelector('h3 button') || extra.querySelector('h3');
    if (first) {
      if (first.tagName === 'H3') first.tabIndex = -1;
      first.focus({preventScroll:true});
    }
    extra.scrollIntoView({block:'start'});
  }
};
all.setAttribute('aria-label','View all services');
let timer;
$('#copyEmail').hidden=false;
$('#copyEmail').onclick=async()=>{
  const link=$('.address a');
  try {
    await navigator.clipboard.writeText(link.textContent);
    $('#feedback').textContent='Email copied';
  } catch {
    const range=document.createRange();
    range.selectNodeContents(link);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    $('#feedback').textContent='Address selected. Use Copy to save it.';
  }
  clearTimeout(timer);
  timer=setTimeout(()=>$('#feedback').textContent='',3600);
};
