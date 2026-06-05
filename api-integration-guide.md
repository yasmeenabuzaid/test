# Nabrix API Integration Guide

This document outlines the expected JSON payloads for the key components within the Nabrix frontend application. The frontend strictly expects these structures to render the DataGrids, Recharts visualizations, and smart UI elements effectively.

## 1. Sales Analytics (Menu Engineering)
**Endpoint:** `GET /api/v1/analytics/menu-engineering`
**Purpose:** Drives the 4-quadrant scatter plot (Stars, Puzzles, Plowhorses, Dogs).

**Expected Payload:**
```json
{
  "data": [
    {
      "name": "Wagyu Burger",
      "popularity": 85,
      "profitability": 90,
      "type": "Star"
    },
    {
      "name": "Basic Fries",
      "popularity": 80,
      "profitability": 35,
      "type": "Plowhorse"
    }
  ]
}
```

## 2. Predictive Forecasting
**Endpoint:** `GET /api/v1/forecast/sales`
**Purpose:** Drives the composed Recharts graph showing actuals, forecasts, and confidence intervals.

**Expected Payload:**
```json
{
  "data": [
    {
      "date": "Oct 7",
      "actual": 5900,
      "event": "National Holiday" 
    },
    {
      "date": "Oct 8",
      "forecast": 4400,
      "lower": 4100,
      "upper": 4700
    }
  ],
  "metrics": {
    "mape": 94.2,
    "projectedVolume": 35050
  }
}
```
*Note: `event` is optional. If provided, the UI will render a vertical reference line overlay.*

## 3. Anomalies & Smart Alerts
**Endpoint:** `GET /api/v1/alerts`
**Purpose:** Populates the DataGrid for anomalies and the Smart Alert side panels.

**Expected Payload:**
```json
{
  "data": [
    {
      "id": "A1",
      "metric": "Sales Volume",
      "expected": "450-500",
      "actual": "310",
      "severity": "P1",
      "branch": "Downtown",
      "time": "2023-10-15T10:24:00Z"
    }
  ]
}
```
*Note: `severity` must be one of: `P1`, `P2`, `P3` to trigger the correct UI glowing badge colors.*

## 4. Administration (Users)
**Endpoint:** `GET /api/v1/admin/users`
**Purpose:** Populates the User Management DataGrid.

**Expected Payload:**
```json
{
  "data": [
    {
      "id": "U1",
      "name": "Ahmed Mansour",
      "email": "ahmed@nabrix.com",
      "role": "Super Admin",
      "scope": "All Branches",
      "status": "Active"
    }
  ]
}
```
*Note: `status` must be `Active` or `Disabled`.*

## 5. Smart Assistant Chat
**Endpoint:** `POST /api/v1/assistant/query`
**Purpose:** Receives user query and returns textual response, SQL query, and chart data.

**Request Payload:**
```json
{
  "query": "What were the top 3 selling items?"
}
```

**Expected Response Payload:**
```json
{
  "role": "assistant",
  "content": "Here are the top 3 selling items based on your data.",
  "sql": "SELECT item_name, SUM(quantity) as total_sales FROM sales_data LIMIT 3;",
  "chartData": [
    { "name": "Spicy Chicken", "sales": 1240 },
    { "name": "Wagyu Burger", "sales": 980 }
  ],
  "suggestions": ["Compare with previous month", "Show by branch"]
}
```
*Note: `sql`, `chartData`, and `suggestions` are optional. If present, the UI will render the specific micro-components.*
