-- Example schema: dbo.FactSales(DateKey, SalesAmount), dbo.DimDate(DateKey, FullDate)
WITH monthly AS (
 SELECT DATEFROMPARTS(YEAR(d.FullDate), MONTH(d.FullDate), 1) AS month_start,
 SUM(f.SalesAmount) AS TotalSales
 FROM dbo.FactSales f JOIN dbo.DimDate d ON d.DateKey=f.DateKey
 GROUP BY YEAR(d.FullDate), MONTH(d.FullDate)
)
SELECT m.month_start, m.TotalSales, p.TotalSales AS PrevMonthSales,
 100.0 * (m.TotalSales-p.TotalSales)/NULLIF(p.TotalSales,0) AS MoMGrowthPct
FROM monthly m LEFT JOIN monthly p ON p.month_start=DATEADD(month,-1,m.month_start)
ORDER BY m.month_start;
