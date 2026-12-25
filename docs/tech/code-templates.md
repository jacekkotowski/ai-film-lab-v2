# Code templates: one idea in R, SQL, Excel, DAX, Python and JavaScript

Read and run 2026-12-25 for QuickFilm 0.63 (`app/assets/js/core/codes.js`: 12 ideas, 59 templates). **After any change of a
template: `python3 tests/codes/run.py --write` in `apk-quickfilm`.** It fills every template with the example's names and with
harder ones (spaces, Polish letters, a language's own words), runs it on small tables and compares the answers: 108 answers,
0 differ (2026-12-25). R (dplyr; parsnip for Tidymodels), SQLite, Python (pandas), node and Excel (LibreOffice) really ran;
**DAX was not run:** it runs only inside Power BI and Excel.

## DAX (Microsoft's pages; not run)

- A table name with a space, a special or a non-English letter stands in single quotes: `'My Sales'[qty]`
  (https://learn.microsoft.com/en-us/dax/dax-syntax-reference).
- The whole `table[column]` is required in ALL, ALLEXCEPT, in CALCULATE's filters and in the time functions; `[column]` alone is
  fine in a calculated column (same page).
- The literal `dt"YYYY-MM-DD"` is not in every version: write `DATE(2026,4,1)`.
- DATEADD: the interval (MONTH) without quotes; it returns only dates that are in the calendar table, which must have no gaps
  (https://learn.microsoft.com/en-us/dax/dateadd-function-dax).
- TOPN: without an order it is descending; ties give more rows; the result is not sorted
  (https://learn.microsoft.com/en-us/dax/topn-function-dax).
- ALLEXCEPT keeps only the filters of the columns named (https://learn.microsoft.com/en-us/dax/allexcept-function-dax).

## Excel

- A column name with a special character (the underscore is on the list too, the space is not) needs a second pair of brackets,
  `sales[[price_net]]`; `[ ] # ' @` in a name are written with a `'` before them
  (https://support.microsoft.com/en-us/office/using-structured-references-with-excel-tables-f5ed2452-2337-4f71-bed3-c8ae6d2b276e).
  After `@` a name with a space takes two pairs as well, `[@[units sold]]`: from practice, not from that page.
- In the file itself: `[@x]` is stored as `T[[#This Row],[x]]`, a whole table as `T[]`, and the new functions with a prefix:
  `_xlfn.XLOOKUP`, `_xlfn._xlws.FILTER`, `_xlfn.SORTBY`, `_xlfn.TAKE`. Without them the file opens with `#NAME?`.
- LibreOffice has XLOOKUP, FILTER, SORTBY and TAKE from 25.8 (package `libreoffice-calc-nogui`; Ubuntu 24.04's own is older: take
  it from a newer Ubuntu into a folder of its own and run it there). **Trap:** in such a folder it needs `/proc`
  (`mount -t proc proc <folder>/proc`); without it no Excel answer comes, and the script counts all 24 as different.

## What the lines must keep

- 18 characters a line with the example's names, 26 at most with his: the board shows 26 in the two-column view.
- A name that is a word of the language is quoted (`"group"` in SQL, `` `in` `` in R).
- A decimal comma of his ("2,5") becomes a point; "1 000" becomes 1000; a date becomes the language's own date.
