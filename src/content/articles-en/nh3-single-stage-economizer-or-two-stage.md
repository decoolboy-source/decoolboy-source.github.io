---
title: Low-temperature NH₃ systems – single-stage with economizer or two-stage
description: The compression ratio is the starting point for choosing between a single-stage economized screw compressor and a two-stage system with an intercooler. NH₃ at −35 °C evaporating and 35 °C condensing gives a ratio of about 14.5.
loai: ky-thuat
ngayDang: 2026-12-10
vi: he-nh3-mot-cap-economizer-hay-hai-cap
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 2: Ammonia Refrigeration Systems (economized single-stage systems, two-stage systems, intercoolers)"
  - "Stoecker W.F. (1998). Industrial Refrigeration Handbook. McGraw-Hill (chapters on multistage systems and intermediate pressure)"
  - "CoolProp 6.6 library (Bell et al., 2014) – NH₃ saturation pressures in the example"
---

Blast freezers and low-temperature stores work at evaporating temperatures of −35 to −45 °C, while condensing temperature in southern Vietnam is around 35 °C. That lift is too large for a simple single compression. There are two ways to split it: a single-stage screw compressor with an **economizer**, or a **two-stage system** with a low-stage compressor, an intercooler and a high-stage compressor.

## Start from the compression ratio

The compression ratio is the ratio of absolute discharge to suction pressure. For NH₃ (saturation pressures from CoolProp):

| Evaporating / condensing | Suction pressure | Discharge pressure | Ratio |
|---|---|---|---|
| −10 °C / 35 °C | 2.91 bar | 13.5 bar | about 4.6 |
| −35 °C / 35 °C | 0.93 bar | 13.5 bar | about 14.5 |
| −40 °C / 35 °C | 0.72 bar | 13.5 bar | about 18.8 |

The higher the ratio, the lower the volumetric and compression efficiency and the higher the discharge temperature. High discharge temperature is a particular issue with NH₃, which runs much hotter than HFC refrigerants at the same conditions. Reciprocating compressors practically have to be staged at high ratios; oil-injected screw compressors tolerate higher ratios because the injected oil cools the compression, but efficiency still falls.

## Single-stage with economizer

The screw compressor has a side port part-way through compression. High-pressure liquid is subcooled in an economizer vessel (or heat exchanger) by flashing part of the liquid at intermediate pressure; that vapour is drawn into the side port.

- **Advantages:** one machine, less equipment and piping, simple control.
- **Limitations:** the intermediate pressure is fixed by the port position on the rotors and varies with load and slide valve position. At part load the economizer benefit falls. Efficiency at high ratios is still below a two-stage system.

## Two-stage system

The low-stage compressor raises vapour from evaporating to intermediate pressure; the discharge gas is desuperheated in the **intercooler**, where high-pressure liquid is also expanded and subcooled; the high-stage compressor then compresses to condensing pressure.

- **Advantages:** each stage works at a moderate ratio, giving higher efficiency and lower discharge temperatures. The intercooler can also feed loads at the intermediate temperature (for example chill rooms or process chilled water), giving a second evaporating level.
- **Limitations:** more equipment, piping, relief valves and controls; higher capital cost.

## Choosing the intermediate pressure

The usual starting point is the **geometric mean** of suction and discharge pressure, p_m = √(p_suction · p_discharge), which gives roughly equal stage ratios. For −35 °C / 35 °C this is about 3.5 bar, a saturation temperature of about −5 °C. The real optimum departs from this depending on the compressors and on whether there is load at the intermediate level; confirm it with the manufacturer's selection software for both stages.

## Which to choose

There is no single threshold for every project, since the answer depends on electricity price, running hours and load configuration. A practical approach:

1. List the evaporating levels needed (freezing, frozen storage, chill storage, chilled water) and the load at each.
2. Calculate the compression ratio for the lowest level. The larger it is, the clearer the efficiency advantage of two-stage.
3. Compare the options on **life-cycle cost**: energy over actual running hours plus capital cost, not just compressor price.
4. If there is already load at an intermediate level, two-stage usually wins because the intercooler serves that level too.

The [NH₃ central refrigeration design](/en/tools/nh3-central-refrigeration-design/) tool calculates the cycle and selects compressors for each level; the [MYCOM](/en/tools/mycom-compressor-selection/) and [GEA](/en/tools/gea-compressor-selection/) selection apps hold single- and two-stage data for cross-checking capacity.
