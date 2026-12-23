import { enhancements } from '../../__ntgds__';

enhancements.set('anchor-nav', () => {
    Array.from(document.querySelectorAll(`[data-anchor-nav="injected"]`)).forEach(n => n?.remove?.());
    const anchorNavs = document.querySelectorAll('[data-anchor-nav]');
    
    for (const anchorNav of anchorNavs) {
        const json = anchorNav.dataset?.anchorNav ?? 0;
        let data;
        try { data = JSON.parse(json) } catch(_err) { data = {} }

        const {title, hn, area} = data;
        const parent = anchorNav.closest(area) ?? anchorNav.parentElement;
        const headings = parent.querySelectorAll(hn);
      
        if (!headings.length) {
            anchorNav.setAttribute('data-anchor-nav-no-headings-found', '');
            continue;
        }
        const nav = document.createElement('nav');
        nav.setAttribute('data-anchor-nav', 'injected');
        nav.setAttribute('aria-label', 'Page Sections');
        let items = '';
        for (const heading of headings) {
            const id = heading.id || heading.innerText.toLowerCase().replace(/\W+/g, '-');
            heading.setAttribute('id', id);
            items += `<li>
                <a href="#${id}" class="plain"><span class="decorate">${heading.innerHTML}</span></a>
            </li>`;
        }
        nav.innerHTML = `
        <strong>${title}</strong>
        <ul>${items}</ul>
        `;
        anchorNav.insertAdjacentElement('afterend', nav);
    }
});