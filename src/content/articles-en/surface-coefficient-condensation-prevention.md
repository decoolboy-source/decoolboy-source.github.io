---
title: Surface heat transfer coefficient for condensation prevention on cold pipes
description: Choosing too high an outer surface coefficient makes the calculated insulation thinner than needed. For a DN50 pipe at −10 °C the result goes from 9 mm to about 20 mm.
loai: ky-thuat
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: he-so-be-mat-chong-dong-suong
canCu:
  - "ISO 12241:2022 – Thermal insulation for building equipment and industrial installations – Calculation rules"
  - "BS 5422:2023 – Method for specifying thermal insulating materials for pipes, tanks, vessels, ductwork and equipment"
  - "ASHRAE Handbook – Fundamentals (2021), Chapter 23: Insulation for Mechanical Systems"
---

Insulation for condensation prevention must be thick enough to keep the outer surface temperature above the dew point of the surrounding air. The calculated thickness depends strongly on the outer surface heat transfer coefficient h₀ (W/m²K).

## Why h₀ matters

Heat passes through the insulation and then from the outer surface to the air. The larger h₀, the closer the outer surface is to the air temperature, so the calculation asks for only a thin layer. Using a large h₀ therefore errs on the **unsafe** side.

ISO 12241 and BS 5422 both calculate the surface coefficient from air velocity and the emissivity of the jacket. For condensation checks on indoor pipes, take near-still air, because that is when the outer surface is coldest. Bright jackets such as aluminium or stainless steel have low emissivity and thus a small h₀, giving thicker insulation. Painted, PVC or rubber finishes have a slightly larger h₀.

## Example

Steel pipe 60 mm outside diameter (DN50), refrigerant at −10 °C, air at 32 °C and 80 % RH, PU insulation with thermal conductivity 0.024 W/(m·K):

| h₀ used | Minimum thickness |
|---|---|
| 23 W/m²K (outdoor wind, often used for heat loss) | about 9 mm |
| 9 W/m²K (still air, painted/PVC jacket) | about 20 mm |
| 5.7 W/m²K (still air, aluminium/stainless jacket) | about 30 mm |

A threefold difference just from the choice of surface coefficient.

## In the Thermodynamic properties lookup app

In the [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/), the default is h₀ = 9 W/m²K, with quick-select buttons by jacket type. If you enter h₀ above 12, the result warns that the insulation may be **thinner than needed in practice**. The calculated thickness is the minimum for condensation prevention. In practice, go up to the next commercial size and also check heat loss if the project has energy-saving requirements.
