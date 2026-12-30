# What happens when an invoice arrives twice?

A client submits an invoice. The server accepts it, but the connection drops before the reply arrives. The client retries. Should the worker start again?

In [Invoice Intake](https://github.com/umutadiyaman59-debug/invoice-intake-pipeline), I separate three decisions.

| Failure | Expected outcome | Evidence |
| --- | --- | --- |
| A client retries with the same key | Return the existing job. A different tenant can reuse that key independently. | [API isolation tests](https://github.com/umutadiyaman59-debug/invoice-intake-pipeline/blob/main/tests/test_api.py) |
| A queue delivers a completed job again | Skip the terminal job. Transient failures have a limited retry budget. | [Worker tests](https://github.com/umutadiyaman59-debug/invoice-intake-pipeline/blob/main/tests/test_reliability.py) |
| The totals disagree | Route the document to review. A second extraction attempt alone cannot settle which figure is correct. | [Review test](https://github.com/umutadiyaman59-debug/invoice-intake-pipeline/blob/main/tests/test_api.py) |

These tests exercise controlled failures. A worker crash between an external call and saving its result still deserves a separate recovery test.

## One calculation, two runtimes

A printed total of 750.00 against 598.00 plus 113.62 leaves **38.38** unexplained. My separate Invoice Check library returns `"3838"` in minor units. Both implementations consume [the same examples](https://github.com/umutadiyaman59-debug/invoice-check/blob/main/cases.json). Compare [JavaScript](https://github.com/umutadiyaman59-debug/invoice-check/blob/main/index.js) with [Python](https://github.com/umutadiyaman59-debug/invoice-check/blob/main/invoice_check.py).

## Hukuçum · Where does the law apply?

A Turkish speaker rents an apartment in Amsterdam. The interface language tells us how to reply. The location and the agreement guide which sources to check. [Follow the decision diagram](https://github.com/umutadiyaman59-debug/hukucum-showcase/blob/main/engineering.md) to see where missing context should interrupt drafting.

## Counting commits

The card covers reachable branch history across repositories I can access. I count a commit once by Git object ID when GitHub links its primary author to my account. The local counter sends only the total to the profile workflow. The date marks the last published change. GitHub’s yearly contribution graph covers other activity and uses a different time window. The branch illustration is decorative.

[Back to profile](README.md) · [Türkçe](README.tr.md)

