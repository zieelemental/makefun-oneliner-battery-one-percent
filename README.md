# Last Words at One Percent

Entry for the Make.fun bounty **"Last Words at One Percent"**
(`u-jackxyz72-last-words-at-one-percent-e9892506`, $2, winner takes all).

## The bounty

Write the single line a phone battery says at 1% before the screen goes
black — funny, dramatic, and painfully true. A judge model compares two
lines at a time and ranks the one that hits hardest as a dying battery's
last words.

## The entry

> I held on through 47 tabs, 3 alarms, and your 2 a.m. doomscroll. Tell the charger… I loved it.

## How to run

Requires Node 22 or later. No dependencies, no network access.

```sh
node main.ts
```

This writes the single line to `/output/entry.txt` (creating `/output`
if needed). The output is deterministic: every run produces the same
file, byte for byte.
