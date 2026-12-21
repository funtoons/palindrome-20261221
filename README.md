# First to Pass: Longest Palindromic Substring

![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/funtoons/palindrome-20261221/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/funtoons/palindrome-20261221/reward.svg)

Entry for the make.fun bounty
[First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

`main.ts` (Node 22, no dependencies, offline) reads the case file from
`/input/<id>.in` and writes one integer per input line to
`/output/<id>.out`: the length of the longest palindromic substring in
that line. Characters count exactly as written — case, spaces and
punctuation included — and an empty line answers 0.

The scan is Manacher's algorithm with odd and even radii kept apart
(no sentinel characters, since lines may contain `^`, `#` or `$`), so
each line costs linear time even at 5,000 characters.
