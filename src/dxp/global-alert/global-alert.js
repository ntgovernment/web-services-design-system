import { enhancements } from '../../__ntgds__';

const STORE_NAME = 'global-alerts';

enhancements.set('global-alerts', async () => {
    document.removeEventListener('click', handleDismiss);
    document.addEventListener('click', handleDismiss);

    // Even tho there should only be 1 we cant guarantee that so we use all
    const globalAlertses = document.querySelectorAll('[data-component="global-alerts"]');
    const dismissedAlertIds = getDismissedAlertIds();

    for (const globalAlerts of globalAlertses) {
        const alerts = globalAlerts.querySelectorAll('.global-alert')
        for (const alert of alerts) {
            const idIdx = dismissedAlertIds.indexOf(alert.dataset?.globalAlertId);
            if (idx > -1) {
                dismissedAlertIds.splice(idIdx, 1);
                alert.remove();
            } else {
                alert.classList.add('active', 'show');
                alert.addEventListener(
                    'transitionend',
                    () => alert.classList.remove('show'),
                    { once: true }
                );
            }
        }
        globalAlerts.classList.add('enhanced');
    }

    /**
     *  Any remaining ids must be old because if they weren't removed
     *  when they we encountered in any of the current alerts then they were
     */
});

async function handleDismiss(e) {
    if (!e.target.closest('.global-alert__dismiss')) return;
    const alert = e.target.closest('[data-global-alert-id]');
    if (!alert) return;

    const { globalAlertId, dismissible } = alert.dataset;
    if (globalAlertId && ['session', 'local'].includes(dismissible)) {
        const storage = dismissible === 'session' ? sessionStorage : localStorage;
        const store = getStore(storage);
        if (!store.d.includes(globalAlertId)) {
            store.d.push(globalAlertId);
            storage.setItem(STORE_NAME, JSON.stringify(store));
        }
        
        // alert.classList.add('remove');
        // alert.addEventListener(
        //     'transitionend',
        //     () => {
        //          setTimeout(() => {
                    alert.remove();
        //         }, 500);
        //     },
        //     { once: true }
        // );
       
    }
}

function getDismissedAlertIds() {
    const session = getStore(sessionStorage);
    const local = getStore(localStorage);
    return [...session.d, ...local.d];
}

const blankStore = {
    // dismissed
    d: []
};

function getStore(storage) {
    let store;
    try {
        store = JSON.parse(storage.getItem(STORE_NAME) || 0);
        if (!store?.d) return {...blankStore};
    } catch (err) {
        store = {...blankStore};
    }
    return store;
}