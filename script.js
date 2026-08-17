// Underrated Media — interactions
(function(){
  const list = document.getElementById('source-list');
  const empty = document.getElementById('empty');
  const chips = document.querySelectorAll('.chip');
  const cells = document.querySelectorAll('.cell');
  let current = 'all';

  const LABEL = {
    'unseen-quality':'Underrated',
    'seen-quality':'Worth your feed',
    'unseen-slop':'Irrelevant',
    'seen-slop':'The slop'
  };

  function render(filter){
    const items = SOURCES.filter(s =>
      filter==='all' || s.quadrant===filter
    );
    if(items.length===0){ list.innerHTML=''; empty.hidden=false; return; }
    empty.hidden=true;
    list.innerHTML = items.map(s=>`
      <article class="source">
        <div class="source-meta">
          <span class="source-tag">${LABEL[s.quadrant]||s.quadrant}</span>
          <a class="source-link" href="${s.url}" target="_blank" rel="noopener">visit ↗</a>
        </div>
        <div class="source-body">
          <h3><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></h3>
          <p class="source-desc">${s.desc}</p>
        </div>
      </article>`).join('');
  }

  function setFilter(f){
    current = f;
    chips.forEach(c=>c.classList.toggle('active', c.dataset.filter===current));
    cells.forEach(c=>c.classList.toggle('active', c.dataset.q===current && current!=='all'));
    render(current);
  }

  chips.forEach(chip=>chip.addEventListener('click',()=>setFilter(chip.dataset.filter)));

  cells.forEach(cell=>cell.addEventListener('click',()=>{
    const f = cell.dataset.q;
    setFilter(current===f ? 'all' : f);
  }));

  render('all');
})();
