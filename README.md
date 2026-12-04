# Subsea Cables & Digital Backbone UCITS ETF — Institutional Analytics Terminal

Interactive institutional quantitative analytics terminal and automated 2-page iShares-style PDF Factsheet generator built around `Submarine_Cable_ETF_Weights_v2.xlsx`.

## Architecture

1. **Python Quantitative & Backtest Pipeline (`pipeline/`)**
   - Parses all 100 constituents, 3 subsea ecosystem pillars, and `Offshore O&G` / `Micro-Cap (<$1B)` flags from `ETF Constituents & Weights`.
   - Strips parenthetical exchange suffixes (`ABBN.SW (SIX)` -> `ABBN.SW`, `NOK (NYSE / HEL)` -> `NOK`, `BABA (NYSE/HKEX)` -> `BABA`) and fetches live USD market caps + 6 years of USD-converted adjusted close prices via `yfinance` (1-year estimation warm-up + 5-year out-of-sample evaluation).
   - Evaluates 4 weighting architectures over a 5-year quarterly-rebalanced backtest:
     - **(a)** Tiered Pillar `50/30/20` + `4.5%` Iterative Cap
     - **(b)** Markowitz Max-Sharpe Optimization (`scipy.optimize` SLSQP on Ledoit-Wolf shrunk covariance & Bayes-Stein expected returns under UCITS `5/10/40` constraints)
     - **(c)** Pooled Uncapped Market-Cap (`100` stocks)
     - **(d)** MSCI World Proxy (`URTH`)
   - Computes `CAGR`, `Annualized Volatility`, `Sharpe Ratio`, `Max Drawdown`, `Historical 95% Daily VaR / CVaR`, `Annualized Turnover`, and a **1,255-day UCITS 5/10/40 Daily Drift Breach Audit**.

2. **Interactive React + Vite + Tailwind + Recharts Terminal (`src/`)**
   - Live interactive sidebar controls: `Tiered 50/30/20` vs. `Markowitz Max-Sharpe`, `Exclude Offshore O&G`, `Min Market Cap ($0B–$5B)`, `Single-Stock Cap (3%–10%)`, and coupled `Pillar Weight` sliders.
   - 4 tabs: **Overview & Thesis**, **Risk & UCITS 5/10/40 Audit**, **Holdings Explorer (100)**, and **Methodology**.
   - **Automated 2-Page PDF Factsheet**: Both an in-app 2-page A4 print preview and deterministic 1-click 2-page vector PDF export (`jsPDF` + `jspdf-autotable`).

## Commands

```powershell
# 1. Re-run data & backtest pipeline (uses cache unless --no-cache passed)
C:\Users\fares\AppData\Local\Python\bin\python.exe pipeline/run_pipeline.py
C:\Users\fares\AppData\Local\Python\bin\python.exe pipeline/test_pipeline.py

# 2. Build & start frontend terminal
$env:PATH = "$PWD\.tools\node;$env:PATH"
npm run build
npm run dev
```
