---
title: Evaporative condenser water – evaporation, cycles of concentration and blowdown
description: Estimating evaporation from heat rejection, the relationship between cycles of concentration, blowdown and make-up water, and why insufficient blowdown costs condenser capacity.
loai: ky-thuat
ngayDang: 2026-12-10
vi: nuoc-dan-ngung-bay-hoi-xa-day
canCu:
  - "ASHRAE Handbook – HVAC Applications (2023), Water Treatment: Deposition, Corrosion, and Biological Control chapter"
  - "ASHRAE Handbook – HVAC Systems and Equipment (2024), Condensers chapter (Evaporative Condensers) and Cooling Towers chapter"
  - "ANSI/ASHRAE Standard 188-2021 – Legionellosis: Risk Management for Building Water Systems"
  - "IAPWS-IF97 – latent heat of vaporisation of water (about 2,420 kJ/kg at 35 °C)"
---

Evaporative condensers and cooling towers reject heat mainly by evaporating water. The water that evaporates is pure; the dissolved minerals stay behind in the basin. Without bleeding off concentrated water and adding fresh water, the mineral concentration keeps rising, scale forms on the tubes and the unit loses capacity. This article summarises the three figures you need: evaporation E, blowdown B and make-up M.

## Evaporation

If all the heat rejected is assumed to leave by evaporation (on the safe side for water supply), evaporation equals the heat rejection divided by the latent heat of vaporisation of water:

E ≈ Q_k / r

with r about 2,420 kJ/kg at 35 °C. For example, a heat rejection of 1,000 kW gives E ≈ 1,000 / 2,420 ≈ 0.41 kg/s, or about **1.5 m³/h**. In practice part of the heat leaves as sensible heat in the air, so evaporation is slightly lower; manufacturers usually give a specific ratio for the operating conditions.

## Cycles of concentration

The **cycles of concentration** C is the ratio of dissolved solids concentration in the circulating water to that in the make-up water. From a mass balance (ignoring drift, which is very small on units with good drift eliminators):

- Make-up: M = E + B
- Blowdown: B = E / (C − 1)

With E = 1.5 m³/h:

| Cycles of concentration C | Blowdown B | Make-up M |
|---|---|---|
| 2 | 1.5 m³/h | 3.0 m³/h |
| 3 | 0.75 m³/h | 2.25 m³/h |
| 4 | 0.5 m³/h | 2.0 m³/h |
| 6 | 0.3 m³/h | 1.8 m³/h |

Raising C from 2 to 4 cuts make-up water by a third; going on to 6 saves only a little more. Meanwhile, the higher C is, the more concentrated the circulating water and the greater the risk of scale and corrosion.

## How many cycles to allow

The allowable C depends on the make-up water quality and the condenser manufacturer's limits for circulating water: hardness, alkalinity, chloride, total dissolved solids, pH. Whichever parameter reaches its limit first determines C. For example, make-up water high in chloride means C must be low to protect the galvanising and steel tubes.

The procedure:

1. Have the make-up water analysed.
2. Compare it with the circulating water limits in the condenser manufacturer's documents.
3. Calculate the highest C at which no parameter exceeds its limit; take a little less for margin.
4. Set the blowdown controller on the conductivity corresponding to that C, instead of blowing down on a fixed timer.

If a chemical treatment programme is used, the chemical supplier will give a target C higher than the raw water would allow; the chemical dosing must then be maintained and checked regularly.

## Microbiology

A warm basin with light and nutrients is where bacteria grow, Legionella among them. ASHRAE 188 requires building water systems to have a **risk management plan**: identifying hazard points, control measures (biological treatment, regular cleaning, avoiding stagnant water in dead legs), monitoring and records. A condenser that has stood idle for a long time must be drained or circulated and treated before restarting.

## Signs of insufficient blowdown

- Condensing pressure rising month by month with the same load and weather.
- White scale on tubes, drift eliminators and spray nozzles.
- Basin water conductivity above the set point.

A table of causes of high condensing pressure and a calculator for cycles of concentration, blowdown and make-up water are in the [Refrigeration handbook](/en/tools/refrigeration-handbook/) (the Evaporative condenser water: limits, blowdown, treatment card); for selecting the unit see [Selecting evaporative condensers](/en/articles/evaporative-condenser-selection/).
