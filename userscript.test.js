import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// SCRIPT can point the tests at another version of the script.
const file = process.env.SCRIPT ?? new URL('./amazon-sort-by-reviews.user.js', import.meta.url);
const code = readFileSync(file, 'utf8');

/** Runs the script on a page and returns the URL it redirects to, or null. */
function redirect(href) {
    let target = null;
    const location = { href, replace: (to) => { target = to; } };
    vm.runInNewContext(code, { window: { location }, location, URL, console: { log() {} } });
    return target;
}

const A = 'https://www.amazon.com';
const SORT = 's=review-count-rank';

test.each([
    ['plain search', '/s?k=usb+cable', `/s?k=usb+cable&${SORT}`],
    ['path-style search', '/s/ref=nb_sb_noss?k=usb', `/s/ref=nb_sb_noss?k=usb&${SORT}`],
    ['fragment stays last', '/s?k=usb#top', `/s?k=usb&${SORT}#top`],
    ['query encoding is kept', '/s?k=a%20b&rh=n%3A1%2Cp_72%3A2', `/s?k=a%20b&rh=n%3A1%2Cp_72%3A2&${SORT}`],
    ['parameter ending in s', '/s?k=usb&bbs=1', `/s?k=usb&bbs=1&${SORT}`],
])('sorts: %s', (_, from, to) => {
    expect(redirect(A + from)).toBe(A + to);
    expect(redirect(A + to)).toBeNull(); // no redirect loop
});

test.each([
    ['other sort order', '/s?k=usb&s=price-asc-rank'],
    ['sort order first', '/s?s=review-count-rank&k=usb'],
    ['no query', '/s'],
    ['store page', '/stores/page/ABC'],
    ['sponsored link', '/sspa/click?ie=UTF8&url=%2Fdp%2FB000'],
    ['product page', '/dp/B000'],
])('leaves alone: %s', (_, path) => {
    expect(redirect(A + path)).toBeNull();
});

test('metadata block is valid', () => {
    const block = code.match(/^\/\/ ==UserScript==\n([\s\S]*?)\n\/\/ ==\/UserScript==$/m)?.[1];
    expect(block).toBeDefined();
    for (const key of ['name', 'namespace', 'version', 'match', 'run-at', 'grant']) {
        expect(block).toMatch(new RegExp(`^// @${key}\\s+\\S`, 'm'));
    }
});
