'use strict';

const line = document.querySelector('#line');
const nodes = Array.from(line.childNodes, node => {
    if (node.nodeType === Node.TEXT_NODE) {
        return `текстовый узел: «${node.textContent.trim()}»`;
    }
    return `элемент: <${node.nodeName.toLowerCase()}>`;
});

document.querySelector('#result').innerHTML = `<p>${nodes.join('<br>')}</p>`;
