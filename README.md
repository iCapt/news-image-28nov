[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/iCapt/news-image-28nov/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/iCapt/news-image-28nov/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Entry for the [make.fun news-image-20261128 bounty](https://make.fun/bounty/news-image-20261128).

# 28 November 2026 — The World in One Day

An entry for the make.fun bounty "Sum up 28 November's world news in one image".

The entry is a single 1024×1024 PNG that sums up the world's news of Saturday
28 November 2026 as a newspaper front page: the Middle East (Gaza) and the
Taiwan local elections, with an "Also Reported" strip for Yemen. The Macy's
Thanksgiving Day Parade was deliberately left out of this image: both
independent reviewers (Kimi + DeepSeek) concluded its only source was a search
snippet, not a fully verified article, so it is not presented as an equal news
panel. Every fact on the image comes from the sources below; the judge has no
news feed, so the image carries its own headlines, dates and locations.

## How it works

`main.ts` (Node 22) copies the pre-made `entry.png` from this repository to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR/entry.png` when set). The copy
is byte-identical on every run: no network, no randomness, no clock.

## Sources (all published 28 November 2026)

- PBS NewsHour (AP) — "Doctors Without Borders condemns Israeli strike that
  killed 2 Gaza staff, and other Middle East news", 28 Nov 2026, 10:53 AM EST.
  https://www.pbs.org/newshour/world/doctors-without-borders-condemns-israeli-strike-that-killed-2-gaza-staff-and-other-middle-east-news
- Al Jazeera (Staff + Reuters) — "Taiwan opposition party wins re-election in
  Taipei mayoral race", 28 Nov 2026.
  https://www.aljazeera.com/news/2026/11/28/taiwan-opposition-party-wins-re-election-in-taipei-mayoral-race
- The Guardian — "Two Médecins Sans Frontières staff killed by Israeli strike
  in Gaza, charity says", 28 Nov 2026.
  https://www.theguardian.com/world/2026/nov/28/medecins-sans-frontieres-staff-killed-gaza-israeli-strike
- The Guardian — "'Victory for democracy': Taiwan's ruling party secures best
  result in a decade", 28 Nov 2026.
  https://www.theguardian.com/world/2026/nov/28/taiwan-ruling-party-dpp-secures-best-result-in-decade-china

## Facts shown (source-supported only, exactly as on the image)

- Gaza: 2 MSF staff killed near an MSF clinic in Gaza City.
- Yemen (Also Reported strip): airstrikes hit Sanaa; 15 reported hurt.
- Taiwan: KMT keeps Taipei (Chiang Wan-an re-elected); DPP best result in a
  decade overall; 33 Chinese warplanes circled the island — 27 Nov context,
  labeled "(27 Nov)" on the image so it is not read as 28 Nov news.

## License

MIT — see LICENSE.
