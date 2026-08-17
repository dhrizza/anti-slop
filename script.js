// Underrated Media, interactions
(function(){
  const list = document.getElementById('source-list');
  const empty = document.getElementById('empty');

  // Derive a YouTube video thumbnail from a watch/share URL
  function videoThumb(url){
    const m = url.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : null;
  }

  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // content: thumbnail + title, or blank slot
  function contentHalf(c){
    if(!c || !c.url){
      return `
        <div class="thumb thumb-empty">
          <span class="th-icon">▶</span>
          <span class="slot-empty">add a piece of content</span>
        </div>`;
    }
    const thumb = videoThumb(c.url);
    return `
      <a class="thumb" href="${esc(c.url)}" target="_blank" rel="noopener">
        ${thumb ? `<img src="${thumb}" alt="" loading="lazy">` : `<span class="th-icon">▶</span>`}
        <span class="slot-link">${esc(c.title)}</span>
      </a>`;
  }

  // channel: avatar + link, or blank slot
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

  function render(){
    if(!SOURCES.length){ list.innerHTML=''; empty.hidden=false; return; }
    empty.hidden=true;
    list.innerHTML = SOURCES.map(s=>`
      <article class="source">
        <h3 class="source-name">${esc(s.name)}</h3>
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

  render();
})();
