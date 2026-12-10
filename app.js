/* Update the publication list here. All other profile text is in index.html. */
const publications = [
  {id:'zhou2026storage',type:'article',year:2026,title:'Ammonium aluminum sulfate dodecahydrate based composite phase change materials for thermal energy storage and utilization: Properties, enhancements, and applications',authors:'Xinchen Zhou, Qinyue Zheng, Ruzhu Wang*',bibAuthors:'Zhou, Xinchen and Zheng, Qinyue and Wang, Ruzhu',journal:'Journal of Energy Storage',volume:'141',pages:'119185',doi:'10.1016/j.est.2025.119185'},
  {id:'zheng2026heatpump',type:'article',year:2026,title:'Phase change thermal storage enhanced multi-source heat pump for efficient and stable electric vehicle thermal management',authors:'Qinyue Zheng, Lanping Zhao, Xinchen Zhou, Xin Xu, Zhigang Yang',bibAuthors:'Zheng, Qinyue and Zhao, Lanping and Zhou, Xinchen and Xu, Xin and Yang, Zhigang',journal:'Journal of Energy Storage',volume:'142',pages:'118925',doi:'10.1016/j.est.2025.118925'},
  {id:'tan2025bioinspired',type:'article',year:2025,title:'Bioinspired energy-free temperature gradient regulator for significant enhancement of thermoelectric conversion efficiency',authors:'Haohan Tan, Yuqian Zhao, Peng Jin, Xiang Xu, Xinchen Zhou*, Fabio Marchesoni, Jiping Huang*',bibAuthors:'Tan, Haohan and Zhao, Yuqian and Jin, Peng and Xu, Xiang and Zhou, Xinchen and Marchesoni, Fabio and Huang, Jiping',journal:'PNAS',bibJournal:'Proceedings of the National Academy of Sciences',volume:'122',pages:'e2424421122',doi:'10.1073/pnas.2424421122',highlight:true},
  {id:'zhuang2024dipoles',type:'article',year:2024,title:'Cooperative near- and far-field thermal management via diffusive superimposed dipoles',authors:'Pengfei Zhuang, Xinchen Zhou, Liujun Xu, Jiping Huang',bibAuthors:'Zhuang, Pengfei and Zhou, Xinchen and Xu, Liujun and Huang, Jiping',journal:'Applied Physics Reviews',volume:'11',pages:'011416',doi:'10.1063/5.0190120'},
  {id:'zhou2024maintenance',type:'chapter',year:2024,title:'Thermal metamaterials for temperature maintenance: From advances in heat conduction to future convection prospects',authors:'Xinchen Zhou*',bibAuthors:'Zhou, Xinchen',journal:'Diffusionics · Springer',booktitle:'Diffusionics',publisher:'Springer',pages:'173–200',doi:'10.1007/978-981-97-0487-3_10'},
  {id:'zhou2023adaptive',type:'article',year:2023,title:'Adaptive multi-temperature control for transport and storage containers enabled by phase-change materials',authors:'Xinchen Zhou, Xiang Xu, Jiping Huang*',bibAuthors:'Zhou, Xinchen and Xu, Xiang and Huang, Jiping',journal:'Nature Communications',volume:'14',pages:'5449',doi:'10.1038/s41467-023-40988-2',highlight:true},
  {id:'zhou2023effective',type:'article',year:2023,title:'Effective medium theory with hybrid impacts of phase symmetry and asymmetry for analyzing phase transition behavior',authors:'Xinchen Zhou, Weiyan Lin, Fubao Yang, Xiaodong Zhou, Jian Shen, Jiping Huang*',bibAuthors:'Zhou, Xinchen and Lin, Weiyan and Yang, Fubao and Zhou, Xiaodong and Shen, Jian and Huang, Jiping',journal:'EPL (Europhysics Letters)',volume:'141',pages:'16001',doi:'10.1209/0295-5075/acabe1'},
  {id:'lin2022percolating',type:'article',year:2022,title:'Direct visualization of percolating metal-insulator transition in V2O3 using scanning microwave impedance microscopy',authors:'Weiyan Lin, Huanyu Zhang, Yoav Kalcheim, Xinchen Zhou, Fubao Yang, Yang Shi, Yang Feng, Yihua Wang, Jiping Huang, Ivan K. Schuller, Xiaodong Zhou, Jian Shen',bibAuthors:'Lin, Weiyan and Zhang, Huanyu and Kalcheim, Yoav and Zhou, Xinchen and Yang, Fubao and Shi, Yang and Feng, Yang and Wang, Yihua and Huang, Jiping and Schuller, Ivan K. and Zhou, Xiaodong and Shen, Jian',journal:'Science China Physics, Mechanics & Astronomy',volume:'65',pages:'297411',doi:'10.1007/s11433-022-1932-9'},
  {id:'yang2021pavement',type:'article',year:2021,title:'Research and Exploration of Phase Change Materials on Solar Pavement and Asphalt Pavement: A review',authors:'Mai Yang, Xuelai Zhang, Xinchen Zhou, Biao Liu, Xiang Wang, Xiangwei Lin',bibAuthors:'Yang, Mai and Zhang, Xuelai and Zhou, Xinchen and Liu, Biao and Wang, Xiang and Lin, Xiangwei',journal:'Journal of Energy Storage',volume:'35',pages:'102246',doi:'10.1016/j.est.2021.102246'},
  {id:'zhou2020selfenhancement',type:'article',year:2020,title:'Composite phase change materials with heat transfer self-enhancement for thermal energy storage',authors:'Xinchen Zhou, Xuelai Zhang*, Qinyue Zheng',bibAuthors:'Zhou, Xinchen and Zhang, Xuelai and Zheng, Qinyue',journal:'Solar Energy Materials and Solar Cells',volume:'217',pages:'110725',doi:'10.1016/j.solmat.2020.110725'},
  {id:'zhou2020additives',type:'article',year:2020,title:'Aluminum ammonium sulfate dodecahydrate with multiple additives as composite phase change materials for thermal energy storage',authors:'Xinchen Zhou, Xuelai Zhang*, Qinyue Zheng',bibAuthors:'Zhou, Xinchen and Zhang, Xuelai and Zheng, Qinyue',journal:'Energy & Fuels',volume:'34',pages:'7607–7615',doi:'10.1021/acs.energyfuels.0c00781'},
  {id:'zheng2020binary',type:'article',year:2020,title:'Experimental investigation of additives enhanced vacuum flash evaporation for binary ice generation',authors:'Qinyue Zheng, Xuelai Zhang, Jun Ji, Xinchen Zhou',bibAuthors:'Zheng, Qinyue and Zhang, Xuelai and Ji, Jun and Zhou, Xinchen',journal:'Asia-Pacific Journal of Chemical Engineering',volume:'15',pages:'e2485',doi:'10.1002/apj.2485'},
  {id:'zheng2020nanofluid',type:'article',year:2020,title:'Experimental research on titanium dioxide nanofluid in vacuum flash evaporation',authors:'Qinyue Zheng, Xuelai Zhang, Xinchen Zhou',bibAuthors:'Zheng, Qinyue and Zhang, Xuelai and Zhou, Xinchen',journal:'International Journal of Energy Research',volume:'44',pages:'6035–6048',doi:'10.1002/er.5315'}
];

const sourceUrl = 'https://jcxb.usst.edu.cn/2026/0608/c18155a366286/page.htm';
let selectedFilter = 'all';
let selectedPublication = null;
const list = document.getElementById('publication-list');
const citationDialog = document.getElementById('citation-dialog');
const citationText = document.getElementById('citation-text');
const copyStatus = document.getElementById('copy-status');
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function renderPublications() {
  const visible = publications.filter(publication => selectedFilter === 'all' || publication.type === selectedFilter);
  document.getElementById('publication-count').textContent = `${visible.length} ${visible.length === 1 ? 'work' : 'works'}`;
  list.innerHTML = visible.map(publication => {
    const url = publication.doi ? `https://doi.org/${publication.doi}` : publication.url;
    const authors = escapeHTML(publication.authors).replace(/Xinchen Zhou\*?/g, match => `<strong>${match}</strong>`);
    const type = publication.type === 'chapter' ? 'Book chapter' : '';
    return `<article class="publication-item" id="${publication.id}">
      <div class="publication-year">${publication.year}</div>
      <div class="publication-body">
        <div class="publication-journal ${publication.highlight ? 'journal-highlight' : ''}"><span>${escapeHTML(publication.journal)}</span>${type ? `<span class="journal-type">${type}</span>` : ''}</div>
        <h3 class="publication-title"><a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHTML(publication.title)}</a></h3>
        <p class="publication-authors">${authors}</p>
        <p class="publication-reference">${publication.volume ? `Vol. ${publication.volume} · ` : ''}${publication.type === 'chapter' ? 'pp. ' : ''}${publication.pages} (${publication.year})</p>
      </div>
      <div class="publication-actions"><a class="doi-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML('DOI: ' + publication.title)}">DOI ↗</a><button class="cite-button" type="button" data-cite="${publication.id}" aria-label="${escapeHTML('Cite: ' + publication.title)}">Cite</button></div>
    </article>`;
  }).join('');
}

function updateMenuLabel() {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

function closeMenu() {
  mobileNav.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  updateMenuLabel();
}

function bibtex(publication) {
  const fields = {title:publication.title,author:publication.bibAuthors};
  if (publication.type === 'chapter') {fields.booktitle = publication.booktitle;fields.publisher = publication.publisher;}
  else {fields.journal = publication.bibJournal || publication.journal;fields.volume = publication.volume;}
  fields.pages = publication.pages.replace(/[–—]/g, '--');
  fields.year = publication.year;
  if (publication.doi) fields.doi = publication.doi;
  else fields.url = publication.url || sourceUrl;
  return `@${publication.type === 'chapter' ? 'incollection' : 'article'}{${publication.id},\n${Object.entries(fields).map(([key,value]) => `  ${key} = {${value}}`).join(',\n')}\n}`;
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileNav.hidden = !open;
  updateMenuLabel();
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {if (event.key === 'Escape' && !mobileNav.hidden) {closeMenu();menuToggle.focus();}});
window.matchMedia('(min-width: 801px)').addEventListener('change', event => {if (event.matches) closeMenu();});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  selectedFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(filter => {const active = filter === button;filter.classList.toggle('active', active);filter.setAttribute('aria-pressed', String(active));});
  renderPublications();
}));

list.addEventListener('click', event => {
  const button = event.target.closest('[data-cite]');
  if (!button) return;
  selectedPublication = publications.find(publication => publication.id === button.dataset.cite);
  citationText.textContent = bibtex(selectedPublication);
  copyStatus.textContent = '';
  citationDialog.showModal();
});
document.getElementById('close-citation').addEventListener('click', () => citationDialog.close());
citationDialog.addEventListener('click', event => {
  if (event.target !== citationDialog) return;
  const rect = citationDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) citationDialog.close();
});
document.getElementById('copy-citation').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(citationText.textContent);
    copyStatus.textContent = 'Citation copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();range.selectNodeContents(citationText);selection.removeAllRanges();selection.addRange(range);
    copyStatus.textContent = 'Please press Ctrl+C (or ⌘C) to copy the selected citation.';
  }
});
document.getElementById('download-citation').addEventListener('click', () => {
  if (!selectedPublication) return;
  const url = URL.createObjectURL(new Blob([bibtex(selectedPublication)], {type:'application/x-bibtex;charset=utf-8'}));
  const link = document.createElement('a');link.href = url;link.download = `${selectedPublication.id}.bib`;document.body.append(link);link.click();link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.desktop-nav a')];
  const observer = new IntersectionObserver(entries => {entries.forEach(entry => {if (entry.isIntersecting) links.forEach(link => {const active = link.hash === `#${entry.target.id}`;link.classList.toggle('active', active);if (active) link.setAttribute('aria-current', 'location');else link.removeAttribute('aria-current');});});}, {rootMargin:'-15% 0px -65% 0px',threshold:0});
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
document.getElementById('year').textContent = new Date().getFullYear();
renderPublications();
