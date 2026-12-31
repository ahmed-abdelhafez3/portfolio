-- Example input: dbo.InvoiceLines with standard Online Retail fields.
WITH purchases AS (
 SELECT CustomerID, InvoiceNo, InvoiceDate, Quantity * UnitPrice AS amount
 FROM dbo.InvoiceLines
 WHERE CustomerID IS NOT NULL AND InvoiceNo NOT LIKE 'C%'
 AND Quantity > 0 AND UnitPrice > 0 AND InvoiceDate IS NOT NULL
), cutoff AS (
 SELECT DATEADD(day,1,MAX(InvoiceDate)) AS as_of FROM purchases
)
SELECT CustomerID, DATEDIFF(day, MAX(InvoiceDate), MAX(as_of)) AS recency_days,
 COUNT(DISTINCT InvoiceNo) AS frequency, SUM(amount) AS monetary
FROM purchases CROSS JOIN cutoff
GROUP BY CustomerID;
