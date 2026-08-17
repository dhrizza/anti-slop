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

  function contentHalf(c){
    if(c && c.title){
      return `<a class="slot-link" href="${c.url}" target="_blank" rel="noopener">${c.title}</a>`;
    }
    return `<span class="slot-empty">— add a piece of content —</span>`;
  }
  function channelHalf(ch){
    if(ch){
      return `<a class="slot-link" href="${ch}" target="_blank" rel="noopener">${ch}</a>`;
    }
    return `<span class="slot-empty">— add the channel —</span>`;
  }

  function render(filter){
    const items = SOURCES.filter(s => filter==='all' || s.quadrant===filter);
    if(items.length===0){ list.innerHTML=''; empty.hidden=false; return; }
    empty.hidden=true;
    list.innerHTML = items.map((s,i)=>`
      <article class="source">
        <div class="source-head">
          <span class="source-num">${String(i+1).padStart(2,'0')}</span>
          <h3>${s.name}</h3>
          <span class="source-tag">${LABEL[s.quadrant]||s.quadrant}</span>
        </div>
        <p class="source-desc">${s.desc}</p>
        <div class="split">
          <div class="split-half">
            <span class="split-label mono">piece of content</span>
            <span class="slot">${contentHalf(s.content)}</span>
          </div>
          <div class="split-half">
            <span class="split-label mono">their channel</span>
            <span class="slot">${channelHalf(s.channel)}</span>
          </div>
        </div>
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
