/**
 * Only add js enhancements when there arent other options
 */
import { enhancements } from '../../../__ntgds__';

const clearableInputsUI = `<span class="clearable-input">
    <a class="clearable-input__button" role="button" aria-label="clear">
        <span class="sr-only">clear</span>
        <i class="fa-thin fa-xmark" aria-hidden></i>
    </a>
<span>`;

enhancements.set('clearableInputs', () => {
    const inputs = document.querySelectorAll('input[data-clear][placeholder]:not([disabled], [readonly])');
    const tmp = document.createElement('div');
    tmp.innerHTML = clearableInputsUI;
    const wrap = tmp.querySelector('.clearable-input');

    inputs.forEach((input) => {
        if (!input.closest('.clearable-input')) {
            const wc = wrap.cloneNode(true)
            setHasValueAttr(input);
            input.insertAdjacentElement('beforebegin', wc);
            wc.insertAdjacentElement('afterbegin', input); 
            if (['month', 'week'].includes(input.getAttribute('type')) && input.type === 'text')
                input.setAttribute('data-type-fallback', '');
        }
    });

    document.removeEventListener('click', handleClick);
    document.removeEventListener('keyup', handleKeyup);
    document.removeEventListener('input', handleInput);

    document.addEventListener('click', handleClick);
    document.addEventListener('keyup', handleKeyup);
    document.addEventListener('input', handleInput);
});

function handleClick (e) {
    const button = e.target.closest('input[data-clear]:not([disabled], [readonly]) ~ .clearable-input__button');
    const input = e.target.closest('.clearable-input')?.querySelector('input[data-clear]');
    if (!button || !input) return;
    clear(input, 'and focus');
    setHasValueAttr(input);
};

function handleKeyup (e) {
    if (e.key !== 'Escape' || !e.target.closest('.clearable-input')) return;
    const input = e.target.closest('input[data-clear]:not([disabled], [readonly])');
    if (input) clear(input);
}

function handleInput (e) {
    console.log(e)
    const input = e.target.closest('input[data-clear]:not([disabled], [readonly])');
    if (input) setHasValueAttr(input);
}

function clear(input, focus) {
    input.value = '';
    focus && input.focus();
}

function setHasValueAttr(input) {
    input.toggleAttribute('data-has-value', !!input.value);
}