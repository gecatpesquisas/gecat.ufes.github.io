# Journal metrics and impact indicators

The publications page uses available journal indicators in the following order:

1. SJR / SCImago quartile when available
2. JCR / Journal Citation Reports indicator when available
3. ABS/AJG when available
4. Qualis/CAPES historical information
5. CAPES / Periódicos-ADM 2025–2028 as a complementary source when the other indicators are missing or incomplete

The color code is:

- Green: higher relative impact based on the strongest available indicator
- Yellow: intermediate or moderate impact
- Red: low impact (not currently used in the dataset)
- Gray: classification needs confirmation

Main complementary source:
https://periodicos-adm.com/

# View and download counters

`assets/js/work-counters.js` shows, on each paper, how many visits opened it (`acesso-<id>`) and how many opened its PDF (`download-<id>`), using GoatCounter events. The numbers only appear when "Allow adding visitor counts on your website" is enabled in the GoatCounter settings, and may lag by up to four hours.

The `<id>` comes from the title. If a title changes, add `"counter_id": "<old id>"` to that entry in the JSON file to keep its count.
