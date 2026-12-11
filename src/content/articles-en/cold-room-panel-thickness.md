---
title: Cold store panel thickness – check heat flux as well as condensation
description: Checking only for condensation gives very thin freezer panels. The thickness should be the larger of the two criteria, allowable heat flux and condensation prevention.
loai: ky-thuat
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: do-day-panel-kho-lanh
canCu:
  - "ISO 6946:2017 – Building components and building elements – Thermal resistance and thermal transmittance (surface resistances Rsi, Rse)"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 23: Refrigerated-Facility Design"
  - "ISO 12241:2022 – Calculation rules (outer surface temperature check against dew point)"
---

Choosing the thickness of insulated panels for a cold store must answer two different questions:

1. **Will the outer face of the panel sweat?** This is the minimum requirement.
2. **How much heat enters through each square metre of wall?** This determines the refrigeration load and the electricity bill over the life of the store.

With PU/PIR panels, the first criterion almost always gives a much smaller thickness than the second. Checking only for condensation leads to freezer panels that are far too thin.

## Example

PU core panel with thermal conductivity 0.022 W/(m·K), outside air 35 °C, 80 % relative humidity (dew point about 31 °C). Target heat flux chosen as 8 W/m².

- **Heat flux criterion:** surface resistances from ISO 6946, Rsi = 0.13 m²K/W, Rse = 0.04 m²K/W.
- **Condensation criterion:** on the warm side take the surface coefficient for still air, about 9 W/(m²·K), because that is when the outer face is coldest (see [Surface heat transfer coefficient for condensation prevention](/en/articles/surface-coefficient-condensation-prevention/)). Using Rse = 0.04 m²K/W at this step gives a thinner, unsafe result.

| Room temperature | By condensation | By heat flux 8 W/m² | Thickness needed |
|---|---|---|---|
| +2 °C | about 15 mm | about 87 mm | 100 mm commercial |
| −20 °C | about 29 mm | about 148 mm | 150 mm commercial |

In both cases the heat flux criterion governs.

## What target heat flux to choose

This is a design decision that balances panel cost against electricity cost over the life of the store. Chapter 23 of the ASHRAE Refrigeration Handbook treats cold store insulation as an operating-cost problem, not just a condensation requirement. In the [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/) app, the target heat flux is an input field with a default of 8 W/m², which the user adjusts to the project's requirements.

The app shows both thicknesses, states which criterion governs and takes the larger value. The table of panel thickness by room temperature has also been recalculated this way.
