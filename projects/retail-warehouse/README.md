# Retail Data Warehouse | Monthly growth

![Monthly sales output](dashboard.jpg)

The SQL Server project uses a star schema with five dimensions and a sales fact table. Its reporting layer includes 15 analytical queries, two views and two stored procedures.

The output shows a fall from roughly 33,343 in January 2016 to 16,055 in February, followed by a March rebound to 58,873. Compare transaction counts and average basket value to investigate whether fewer sales or smaller baskets drove the change.

[Illustrative SQL Server query](analysis.sql) aggregates sales before joining each month to its immediate predecessor. Missing months and zero denominators produce NULL growth. The example expects one date row per DateKey and one fact row per sales line. This folder contains a reporting example and the original screenshot. The full database is not included.
