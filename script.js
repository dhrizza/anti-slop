// Underrated Media — interactions
(function(){
  const list = document.getElementById('source-list');
  const empty = document.getElementById('empty');
  const chips = document.querySelectorAll('.chip');
  let current = 'all';

  const LABEL = {
    'unseen-quality':'Underrated',
    'seen-quality':'Worth your feed',
    'unseen-slop':'Irrelevant',
    'seen-slop':'The slop'
  };

  function render(filter){
    const items = SOURCES.filter(s => filter==='all' || s.quadrant===filter);
    if(items.length===0){ list.innerHTML=''; empty.hidden=false; return; }
    empty.hidden=true;
    list.innerHTML = items.map((s,i)=>`
      <article class="source">
        <div class="source-num">${String(i+1).padStart(2,'0')}</div>
        <div class="source-body">
          <h3><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></h3>
          <p class="source-desc">${s.desc}</p>
        </div>
        <div class="source-tag">${LABEL[s.quadrant]||s.quadrant}</div>
      </article>`).join('');
  }

  function setFilter(f){
    current = f;
    chips.forEach(c=>c.classList.toggle('active', c.dataset.filter===current));
    render(current);
  }

  chips.forEach(chip=>chip.addEventListener('click',()=>setFilter(chip.dataset.filter)));

  render('all');
})();
