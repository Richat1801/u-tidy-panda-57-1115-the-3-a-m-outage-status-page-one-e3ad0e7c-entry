# The 3 A.M. Outage Status Page: One Calm Line

![Node](https://img.shields.io/badge/Node-22-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-main.ts-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)
![Deterministic](https://img.shields.io/badge/output-deterministic-blue)

Entry for the make.fun competition `u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c`.

`main.ts` holds a bank of 16 original calm 3 A.M. outage status lines and
scores each against the published judge criteria, in order: naming the
outage/status/3 A.M. hour, keeping the reader steady, a laugh particular to
a 3 A.M. outage, landing in one breath, and staying honest and useful
without pretending the fix is already in. The top-scoring line is written
to `/output/entry.txt` (one line, at most 140 characters).

Deterministic, standard library only, no network. Run with Node 22:

```sh
node main.ts
```
