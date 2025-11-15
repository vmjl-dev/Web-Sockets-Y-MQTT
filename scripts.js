// Generador dinámico de índice a partir de secciones con id y h3
    (function(){
      const toc = document.getElementById('toc-list');
      const sections = Array.from(document.querySelectorAll('article.content section[id]'));
      if(!toc || sections.length === 0) return;
      sections.forEach(sec => {
        const titleEl = sec.querySelector('h3');
        const titleText = titleEl ? titleEl.textContent.trim() : sec.id;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + sec.id;
        a.textContent = titleText;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          document.getElementById(sec.id).scrollIntoView({behavior:'smooth', block:'start'});
          history.replaceState(null,null,'#' + sec.id);
        });
        li.appendChild(a);
        toc.appendChild(li);
      });
    })();