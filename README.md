# One Line: The Worst Advice You Ever Actually Followed

[![make.fun](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
![rank](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/rizalarkana77/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460-remake/rank.svg)
![reward](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/rizalarkana77/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460-remake/reward.svg)

Entry for the make.fun bounty
[One Line: The Worst Advice You Ever Actually Followed](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460).

## What it does

`main.ts` writes a single confessional line of at most 140 characters to
`entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default
`/output`): the worst advice the writer ever actually followed, and what
it cost.

The line quotes the advice, then the absurd damage: silent at his own
wedding, the priest marries the best man instead -- who keeps the
fiancee and the deposit.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node.js with TypeScript type-stripping support (Node 22+).
No dependencies.

## License

MIT — see [LICENSE](LICENSE).
