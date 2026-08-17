// Underrated Media, interactions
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

  // Derive a YouTube video thumbnail from a watch/share URL
  function videoThumb(url){
    const m = url.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : null;
  }

  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // content half: thumbnail + title link, or blank slot
  function contentHalf(c){
    if(!c || !c.url){
      return `
        <div class="thumb thumb-empty">
          <span class="th-icon">▶︎</span>
          <span class="slot-empty">add a piece of content</span>
        </div>`;
    }
    const thumb = videoThumb(c.url);
    return `
      <a class="thumb" href="${esc(c.url)}" target="_blank" rel="noopener">
        ${thumb ? `<img src="${thumb}" alt="" loading="lazy">` : `<span class="th-icon">▶︎</span>`}
        <span class="slot-link">${esc(c.title)}</span>
      </a>`;
  }

  // channel half: avatar + channel link, or blank slot
  function channelHalf(s){
    if(!s.channelUrl){
      return `
        <div class="thumb thumb-empty">
          <span class="th-icon">◎</span>
          <span class="slot-empty">add the channel</span>
        </div>`;
    }
    const handle = esc(s.channelUrl.split('/').pop());
    return `
      <a class="thumb" href="${esc(s.channelUrl)}" target="_blank" rel="noopener">
        ${s.channelAvatar ? `<img class="avatar" src="${esc(s.channelAvatar)}" alt="" loading="lazy">` : `<span class="th-icon">◎</span>`}
        <span class="slot-link">${handle}</span>
      </a>`;
  }

  function render(filter){
    const items = SOURCES.filter(s => filter==='all' || s.quadrant===filter);
    if(items.length===0){ list.innerHTML=''; empty.hidden=false; return; }
    empty.hidden=true;
    list.innerHTML = items.map((s,i)=>`
      <article class="source">
        <div class="source-head">
          <span class="source-num">${String(i+1).padStart(2,'0')}</span>
          <h3>${esc(s.name)}</h3>
          <span class="source-tag">${LABEL[s.quadrant]||s.quadrant}</span>
        </div>
        <p class="source-desc">${esc(s.desc)}</p>
        <div class="split">
          <div class="split-half">
            <span class="split-label mono">piece of content</span>
            ${contentHalf(s.content)}
          </div>
          <div class="split-half">
            <span class="split-label mono">their channel</span>
            ${channelHalf(s)}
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
