---
title: 'Carga de Precios - Supermarket Price Database'
description: 'Data tool that every day downloads prices from supermarkets and wholesalers across the country and normalizes them into a DuckDB database: retailers, branches, products by EAN and more than 15 million prices ready for analysis.'
location: 'Argentina'
tags: ['data', 'prices', 'etl', 'duckdb', 'python', 'supermarkets']
authors:
  - name: 'MisTec'
    role: 'Data engineering'
---

## Description

Carga de Precios is the data tool behind **Mi Precio**. Every day it downloads prices from supermarkets and wholesalers across the country, cleans them and stores them in a database ready to query.

## Features

### Download

- Downloads the day's price package, or the one for any day of the week
- Safe download in parts: a partially downloaded file never overwrites the previous one

### Loading and Normalization

- Loads retailers, banners, branches, products and prices for each retailer
- Handles differences between retailers: columns with different names, odd headers and files that are not in UTF-8
- Identifies each product by its EAN when the retailer provides it, and otherwise by its internal code
- Final price with and without VAT, price per case for wholesalers and up to two promotions with their description
- Log of every load with the rows loaded and discarded

### Querying

- Summary of what was loaded: totals, days per retailer and prices per date
- DuckDB database queryable with SQL for analysis and to feed Mi Precio

## By the Numbers

- 34 retailers and 2,777 branches across the 24 provinces
- More than 95,000 products
- More than 15 million prices loaded

## Tech Stack

- **Python** with its own command-line interface (`bajar`, `cargar`, `resumen`)
- **DuckDB** to read the files and store the analytical database in a single file
- No heavy dependencies: just the standard library and DuckDB

## Differentiators

- Turns messy data from dozens of retailers into a clean, queryable database
- Fast: millions of rows per day loaded into a single file, with no database server
- It is the database behind **Mi Precio**
