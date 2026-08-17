// The Quiet Corner — interactions
(function(){
  const list = document.getElementById('source-list');
  const empty = document.getElementById('empty-state');
  const chips = document.querySelectorAll('.chip');
  const quads = document.querySelectorAll('.quad');
  let current = 'all';

  const TAG = {
    'unseen-quality':'tl',
    'seen-quality':'tr',
    'unseen-slop':'bl',
    'seen-slop':'br'
  };
  const TAG_LABEL = {
    'unseen-quality':'The Quiet Corner',
    'seen-quality':'Worth Your Feed',
    'unseen-slop':'The Irrelevant',
    'seen-slop':'The Slop'
  };

  function render(filter){
    const items = SOURCES.filter(s =>
      filter==='all' || s.quadrant===filter || TAG_LABEL[filter]===s.quadrant
    );
    if(items.length===0){
      list.innerHTML='';
      empty.hidden=false;
      return;
    }
    empty.hidden=true;
    list.innerHTML = items.map(s=>{
      // map a quadrant/tag (which may be a label or a key) to its CSS class
      let key = s.quadrant;
      const cls = TAG[key]||TAG[Object.keys(TAG).find(k=>TAG_LABEL[k]===key)]||'tl';
      const label = TAG_LABEL[key]||key;
      return `
        <article class="source" data-q="${key}">
          <div class="source-meta">
            <span class="source-tag ${cls}">${label}</span>
            <a class="source-link" href="${s.url}" target="_blank" rel="noopener">visit ↗</a>
          </div>
          <div class="source-body">
            <h3><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></h3>
            <p class="source-desc">${s.desc}</p>
          </div>
        </article>`;
    }).join('');
  }

  // Filters
  chips.forEach(chip=>{
    chip.addEventListener('click',()=>{
      current = chip.dataset.filter;
      chips.forEach(c=>c.classList.toggle('active', c===chip));
      quads.forEach(q=>q.classList.toggle('active', q.dataset.q===current && current!=='all'));
      render(current);
    });
  });

  // Quadrant clicks
  quads.forEach(q=>{
    q.addEventListener('click',()=>{
      const f = q.dataset.q;
      current = (current===f)?'all':f;
      chips.forEach(c=>c.classList.toggle('active', c.dataset.filter===current));
      quads.forEach(x=>x.classList.toggle('active', x.dataset.q===current && current!=='all'));
      render(current);
    });
  });

  render('all');
})();
