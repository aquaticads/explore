function moveChildren(source, target) {
  while (source.firstChild) target.append(source.firstChild);
}

export default function decorate(block) {
  const list = document.createElement('ul');

  [...block.children].forEach((row, index) => {
    const [eyebrowCell, titleCell, copyCell, metaCell] = [...row.children];
    if (!titleCell && !copyCell) return;

    const item = document.createElement('li');
    const article = document.createElement('article');
    article.className = 'destination-guide-card';

    if (block.classList.contains('spotlight') && index === 0) {
      article.classList.add('is-spotlight');
    }

    if (eyebrowCell?.textContent.trim()) {
      const eyebrow = document.createElement('p');
      eyebrow.className = 'destination-guide-eyebrow';
      moveChildren(eyebrowCell, eyebrow);
      article.append(eyebrow);
    }

    if (titleCell) {
      const title = document.createElement('h3');
      title.className = 'destination-guide-title';
      moveChildren(titleCell, title);
      article.append(title);
    }

    if (copyCell) {
      const copy = document.createElement('div');
      copy.className = 'destination-guide-copy';
      moveChildren(copyCell, copy);
      article.append(copy);
    }

    if (metaCell?.textContent.trim()) {
      const meta = document.createElement('p');
      meta.className = 'destination-guide-meta';
      moveChildren(metaCell, meta);
      article.append(meta);
    }

    item.append(article);
    list.append(item);
  });

  block.replaceChildren(list);
}
