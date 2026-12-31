# Online Retail | Customer segmentation

![Retail report](dashboard.jpg)

The report covers more than 541,000 transactions across 38 countries. It compares monthly revenue, order volume by weekday, and the products contributing most to sales. A December dip warrants checking the last available trading day before comparing full months.

## Which customers should receive a retention offer?

Start with each identified customer's most recent purchase, distinct invoice count and total spend. A customer with frequent past orders and a long gap since the last order is a candidate for reactivation. Compare response rates against a holdout group before scaling an offer.

[Illustrative SQL Server query](analysis.sql) calculates these three RFM inputs for positive purchases only. It assumes one row per invoice line, excludes cancellations and does not deduct refunds. Reconcile returns separately for net sales. The original dataset and notebook are not included.
