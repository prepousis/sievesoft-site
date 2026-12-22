/* Sievesoft site script: menu, footer year, and the sieve in the hero. */

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- Menu (phones only; on wider screens the links are always visible) ---
    const nav = document.getElementById('site-nav');
    const toggle = document.querySelector('.menu-toggle');
    const setMenu = (open) => {
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') setMenu(false); });

    // --- Sieve of Eratosthenes, 1 to 100 ---
    const N = 100;
    const STEP_MS = 45;      // pause between strikes
    const PRIME_MS = 500;    // pause when a new prime is picked up
    const grid = document.getElementById('sieve-grid');
    const status = document.getElementById('sieve-status');
    const runButton = document.getElementById('sieve-run');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const cells = [null]; // cells[n] is the element for the number n
    for (let n = 1; n <= N; n++) {
        const cell = document.createElement('span');
        cell.textContent = n;
        grid.appendChild(cell);
        cells.push(cell);
    }

    let run = 0; // increases on every start, so an older run stops itself
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const summary = (count) => count + ' primes up to ' + N + '. The rest were multiples of 2, 3, 5 or 7.';

    // The finished sieve, with no animation.
    const showResult = () => {
        const struck = new Array(N + 1).fill(false);
        struck[1] = true; // 1 is neither prime nor composite
        for (let p = 2; p * p <= N; p++) {
            if (struck[p]) continue;
            for (let m = p * p; m <= N; m += p) struck[m] = true;
        }
        let count = 0;
        for (let n = 1; n <= N; n++) {
            cells[n].className = struck[n] ? 'out' : 'prime';
            if (!struck[n]) count++;
        }
        status.textContent = summary(count);
    };

    const animate = async () => {
        const mine = ++run;
        const struck = new Array(N + 1).fill(false);
        for (let n = 1; n <= N; n++) cells[n].className = '';
        struck[1] = true;
        cells[1].className = 'out';
        status.textContent = '1 is not a prime. Starting at 2.';
        await wait(PRIME_MS * 2);

        for (let p = 2; p * p <= N; p++) {
            if (struck[p]) continue;
            if (mine !== run) return;
            cells[p].className = 'current';
            status.textContent = p + ' is prime. Striking its multiples from ' + (p * p) + '.';
            await wait(PRIME_MS);
            for (let m = p * p; m <= N; m += p) {
                if (mine !== run) return;
                if (struck[m]) continue;
                struck[m] = true;
                cells[m].className = 'out';
                await wait(STEP_MS);
            }
            if (mine !== run) return;
            cells[p].className = 'prime';
        }

        // 11 * 11 is past 100, so everything still standing is prime.
        let count = 0;
        for (let n = 2; n <= N; n++) {
            if (struck[n]) continue;
            count++;
            if (mine !== run) return;
            if (!cells[n].classList.contains('prime')) {
                cells[n].className = 'prime';
                await wait(STEP_MS / 2);
            }
        }
        status.textContent = summary(count);
    };

    const start = () => {
        if (reducedMotion.matches) { run++; showResult(); } else { animate(); }
    };
    runButton.addEventListener('click', start);
    start();
});
