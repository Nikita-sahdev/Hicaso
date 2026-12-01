---
headline: Dashboard design for web apps: questions first, few numbers, fast filters
seoTitle: Dashboard Design for Web Apps That Get Used — Hicaso
description: How to design a web app dashboard people actually use: start with questions, show fewer numbers, add useful filters and keep queries fast.
category: web
date: 2028-01-26
keyword: dashboard design
---

Good dashboard design starts with the questions a person needs answered, not with the data you happen to have. Pick the three to six questions the viewer asks every time they open the page, show one clear number or chart for each, add filters that change the answer, and make sure the page loads quickly. Everything else belongs on a second screen.

Most dashboards fail the opposite way. Someone lists every available metric, arranges them in a grid, and ships. The result looks busy and answers nothing. People open it once, find it hard to read, and go back to exporting a spreadsheet.

## Start with the people and their questions

A dashboard is a tool for a specific person making a specific decision. Write that down before you open a design tool.

1. **Who uses it?** A support lead, a finance manager, a warehouse supervisor, a customer checking their own account. Each wants a different view.
2. **What do they decide?** Whether to add staff today, which invoices to chase, which campaign to pause.
3. **How often do they look?** Every hour, every morning, once a month. This sets how fresh the data must be.
4. **What do they do next?** If a number looks bad, where do they click? A dashboard with no path to action is a report.

Interview two or three real users. Ask them to show you how they answer these questions today. Their spreadsheet, their notes and their sticky notes are your best requirements document.

Write the questions as sentences: "Are we on track to ship this week's orders?" or "Which customers have not paid after thirty days?" Each sentence should map to a single element on the page. If an element answers no question, remove it.

## Show fewer numbers

Every extra number competes with the important one. A practical rule is to put the key figures first, in a row at the top, and keep that row short. Five or six at most is plenty.

For each key number, include:

- **The value, large and readable.**
- **A comparison.** Against last week, last month or a target. A number alone, such as "1,240", means little without context.
- **A direction.** An arrow or small trend line, labeled in words for people who cannot rely on color.

Below that, give each supporting chart a plain-language title that states what it shows, such as "Orders per day, last 30 days". A title like "Order analytics" tells the reader nothing.

Resist the urge to add every chart type. A few reliable choices cover most needs:

| Question | Good choice |
|---|---|
| How is this changing over time? | Line chart |
| How do categories compare? | Bar chart, sorted |
| What share is each part? | Bar chart or simple table; use pie only for two or three parts |
| What exactly are the values? | Table with sorting |
| Is this on target? | A single number against a target |

Avoid 3D charts, dual axes that need explaining, and decorative gauges. If someone must study the chart to understand it, it is not doing its job.

## Layout and hierarchy

People scan a dashboard from the top left. Use that.

- Put the most important, most-asked question at the top left.
- Group related items together and give each group a short heading.
- Use white space to separate groups instead of heavy borders.
- Keep consistent units, date formats and number formats across the page.
- Use color to carry meaning, not decoration. Reserve red and green for status, and add a label or icon so the meaning does not rely on color alone.

Check contrast and keyboard access as you design. Charts need text alternatives or a table view for people who use screen readers. Our overview of [web accessibility basics](/blog/web-accessibility-wcag-basics) is a good starting point.

On small screens, stack the groups in priority order and let tables scroll horizontally. Decide early whether mobile is a real use case. A manager checking numbers on a phone needs a different layout from an analyst at a desk.

## Filters that earn their place

Filters let one dashboard serve many questions, but each one adds cost: another control to learn, another combination to test, another query to run.

The filters that nearly always matter:

- **Date range**, with presets such as today, last 7 days, last 30 days and this month, plus a custom range.
- **The main dimension of your business**, such as location, team, product line or account.
- **Status**, where the data has a lifecycle.

Make filters behave well:

1. **Apply one set of filters to the whole page.** If each chart has its own date range, readers misread the page.
2. **Show the active filters** near the top, so a screenshot is self-explanatory.
3. **Put the state in the URL.** A colleague can open the same view from a link, and the browser's back button works.
4. **Provide a clear reset.**
5. **Remember a sensible default**, such as the last 30 days, so the dashboard is useful on first load.

Add drill-down where it helps: click a bar to see the rows behind it. This turns a summary into a path to action.

## Performance

A dashboard that takes ten seconds to load will not be opened often. Slow dashboards usually come from running heavy queries against live production tables on every page view.

Ways to speed things up:

- **Aggregate in advance.** Keep summary tables, or materialized views in PostgreSQL, that are refreshed on a schedule. Querying a table of daily totals is far cheaper than scanning every order.
- **Index the columns you filter and group by,** and check query plans with `EXPLAIN`.
- **Cache results** for filters that many people share, with a short expiry that matches how fresh the data must be.
- **Load in pieces.** Render the key numbers first, then load charts as they become ready, with skeleton placeholders so the layout does not jump.
- **Limit the data sent to the browser.** Send aggregated points, not a million rows, and paginate tables.
- **Use a read replica or analytics store** if reporting queries slow down your main database. Move to a separate warehouse only when the volume demands it.

Be honest with users about freshness. A small "Updated 10 minutes ago" label prevents a lot of confusion and support questions. For measuring page speed itself, see our explanation of [Core Web Vitals](/blog/core-web-vitals-explained).

## Handle empty, loading and error states

Real dashboards spend a lot of time in states that designers skip.

- **Empty:** A new account has no data. Say what will appear and how to start, instead of showing blank charts.
- **Loading:** Use skeletons that match the final layout.
- **Partial failure:** If one chart's query fails, show an error in that tile with a retry, and keep the rest of the page working.
- **No results after filtering:** Say so, and offer to clear the filters.

## Test with real users and real data

Fake data makes every dashboard look good. Test with real volumes, including your largest customer, and with awkward data: nulls, very long names, a single day of history, a number that is zero.

Then watch someone use it. Give them a question from your list and see how long it takes to answer. If they hesitate, the design has a problem, whatever the chart looks like. After launch, track which elements get used. If nobody touches a filter or opens a tile, remove it.

## Questions people ask

### How many metrics should a dashboard have?

There is no fixed number, but fewer is better. Aim for a short row of key figures and a handful of supporting charts that answer your listed questions. If a dashboard needs scrolling through dozens of tiles, split it by audience or topic.

### Should I use a charting library or a BI tool?

For a dashboard inside your product, use a charting library, such as Chart.js, Recharts or D3, so that it matches your design and permissions. A business-intelligence tool can suit internal analysis by a data team. Embedding one in a customer-facing product brings licensing and permission questions to check first.

### How real-time does a dashboard need to be?

Most do not need second-by-second data. Match freshness to the decision: operations screens may need updates every few seconds, while finance summaries are fine with an hourly or daily refresh. Fresher data costs more to compute and serve.

### How do I make a dashboard accessible?

Do not rely on color alone, provide text or table alternatives for charts, support keyboard navigation for filters and drill-downs, and check contrast. Test with a screen reader at least once.

If you are planning a dashboard or reporting feature inside your product and want a team to design and build it, see [our UI/UX design service](/services/ui-ux-design) and tell Hicaso which decisions it should support.
