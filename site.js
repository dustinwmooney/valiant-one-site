const $ = selector => document.querySelector(selector);
const nav = $('#nav'), toggle = $('#toggle');
function menu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => menu(!nav.classList.contains('open')));
document.addEventListener('click', e => {if (!toggle.contains(e.target)) menu(false)});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {menu(false);toggle.focus()}
});
const services = {
  risk: ['Geopolitical risk', 'Could a change in government put a planned investment at risk?', [
    'A country brief covering political developments relevant to the investment.',
    'Scenarios showing how a policy change could affect costs, timelines and suppliers.',
    'A watchlist of decisions and dates that could change the outlook.']],
  security: ['Security advisory', 'Should a team proceed with travel during a period of local unrest?', [
    'A destination assessment covering travel conditions and potential disruptions.',
    'A review of travel plans, communication needs and available alternatives.',
    'A checklist assigning responsibility for postponing travel or checking in with staff.']],
  intelligence: ['Intelligence services', 'How much confidence can you place in a prospective partner’s public claims?', [
    'A profile drawn from corporate filings, public statements and local reporting.',
    'A source log distinguishing independent corroboration from repeated claims.',
    'A concise assessment of discrepancies and questions to raise with the partner.']]
};
const dialog = $('#service');
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
  const [name,question,items]=services[button.dataset.service];
  $('#serviceName').textContent=name;
  $('#question').textContent=question;
  $('#deliverables').replaceChildren(...items.map(text => {const item=document.createElement('li');item.textContent=text;return item}));
  $('#inquire').href='mailto:dustin@valiantone.io?subject='+encodeURIComponent('Valiant One inquiry — '+name);
  dialog.showModal();
  dialog.scrollTop=0;
}));
$('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click', e=>{if(e.target===dialog)dialog.close()});
const steps = [$('#result').textContent, 'The union has announced a vote, but the port has issued no closure notice. The carrier can hold an alternative booking until Thursday. A vote alone does not establish a shutdown date.', 'Hold the alternative booking. If the carrier cannot confirm unloading before inventory runs out, reroute by Thursday. Reassess sooner if the port announces a closure.'];
document.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  $('#result').textContent=steps[button.dataset.step];
}));
$('#copyEmail').addEventListener('click', async()=>{
  const a=$('.email a');
  try {await navigator.clipboard.writeText(a.textContent);$('#copied').textContent='Email address copied'}
  catch {const range=document.createRange();range.selectNodeContents(a);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);$('#copied').textContent='Address selected. Use Copy to save it.'}
});
$('#year').textContent=String(new Date().getFullYear());
