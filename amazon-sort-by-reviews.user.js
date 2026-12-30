// ==UserScript==
// @name         Amazon: sort by review count
// @namespace    https://github.com/benpm/amazon-sort-by-reviews
// @version      1.0.0
// @description  Sorts Amazon search results by review count unless another sort order is chosen
// @author       James Sterling (original), benpm
// @license      MIT
// @homepageURL  https://github.com/benpm/amazon-sort-by-reviews
// @supportURL   https://github.com/benpm/amazon-sort-by-reviews/issues
// @match        https://www.amazon.com/s*
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==

// Based on https://greasyfork.org/en/scripts/448403-amazon-auto-sort-by-review-count

(function () {
    'use strict';

    const url = new URL(window.location.href);
    // @match also covers /stores, /sspa and so on; only /s and /s/... are searches.
    const isSearch = url.pathname === '/s' || url.pathname.startsWith('/s/');
    if (!isSearch || !url.search || url.searchParams.has('s')) return;

    // Append as text: searchParams.set() would re-encode the rest of the query.
    url.search += '&s=review-count-rank';
    window.location.replace(url.href);
})();
