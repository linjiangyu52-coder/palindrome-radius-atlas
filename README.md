# palindrome-radius-atlas

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/linjiangyu52-coder/palindrome-radius-atlas/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/linjiangyu52-coder/palindrome-radius-atlas/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Radius Atlas: for each input line, the length of its longest palindromic
substring. Two radius maps (odd and even centres) are charted over the raw
bytes in linear time, reusing mirror images inside the rightmost palindrome
found so far. No sentinel characters are inserted, so `^`, `#` and `$` in a
line are ordinary bytes; case, spaces and punctuation all count exactly.
Empty lines answer 0, and the empty piece after the file's final LF is not
a line.

## Run it

```sh
node main.ts
```

Reads the single `/input/<id>.in` file and writes one integer per line to
`/output/<id>.out`. For local checks, explicit paths also work:
`node main.ts <input.in> <output.out>`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
