// Underrated Media, interactions
(function(){
  const list = document.getElementById('source-list');
  const empty = document.getElementById('empty');

  function videoThumb(url){
    const m = url.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : null;
  }

  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // content half: thumbnail only
  function contentHalf(c){
    const thumb = videoThumb(c.url);
    return `
      <a class="thumb" href="${esc(c.url)}" target="_blank" rel="noopener">
        ${thumb ? `<img src="${thumb}" alt="" loading="lazy">` : '<span class="th-icon">▶</span>'}
      </a>`;
  }

  // channel half: avatar + handle
  function channelHalf(s){
    const last = s.channelUrl.split('/').pop();
    // show the @handle if present, otherwise the source name (not the raw ID)
    const handle = (last.startsWith('@')) ? last : s.name;
    return `
      <a class="thumb" href="${esc(s.channelUrl)}" target="_blank" rel="noopener">
        ${s.channelAvatar ? `<img class="avatar" src="${esc(s.channelAvatar)}" alt="" loading="lazy">` : '<span class="th-icon">◎</span>'}
        <span class="slot-link">${esc(handle)}</span>
      </a>`;
  }

  // editorial comment, quoted and muted
  function comment(s){
    return s.comment ? `<p class="comment">&ldquo;${esc(s.comment)}&rdquo;</p>` : '';
  }

  function render(){
    if(!SOURCES.length){ list.innerHTML=''; empty.hidden=false; return; }
    empty.hidden=true;
    list.innerHTML = SOURCES.slice().reverse().map(s=>{
      // WITH a specific piece: two-column split
      if(s.content && s.content.url){
        return `
          <article class="source">
            <h3 class="source-name">${esc(s.name)}</h3>
            ${comment(s)}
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
          </article>`;
      }
      // WITHOUT a specific piece: channel full-width
      return `
        <article class="source">
          <h3 class="source-name">${esc(s.name)}</h3>
          ${comment(s)}
          <div class="split full">
            <div class="split-half">
              <span class="split-label mono">their channel</span>
              ${channelHalf(s)}
            </div>
          </div>
        </article>`;
    }).join('');
  }

  render();
})();