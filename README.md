# Amazon: sort by review count

A userscript that sorts amazon.com search results by number of reviews by default.

Based on [Amazon auto sort by review count](https://greasyfork.org/en/scripts/448403-amazon-auto-sort-by-review-count)
v0.2 by [James Sterling](https://greasyfork.org/en/users/706998-james-sterling), MIT licensed.

## Install

With a userscript manager such as Tampermonkey or Violentmonkey, open
[amazon-sort-by-reviews.user.js](https://github.com/benpm/amazon-sort-by-reviews/raw/main/amazon-sort-by-reviews.user.js).
The manager may update the script from that address.

## Changes from the original

- Only changes search pages. The original also changed other addresses starting with `/s`,
  such as `/stores/...` and sponsored `/sspa/...` links, which could break them.
- Keeps a sort order that you choose yourself, instead of adding a second `s=` parameter.
- Works on addresses with a `#fragment`, where the original added the parameter after the `#`.
- Drops `smile.amazon.com`, which Amazon has shut down.

## Test

`bun test`. There is no build step: the `.user.js` file is what gets installed.
