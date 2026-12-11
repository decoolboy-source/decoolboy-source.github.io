---
title: Refrigerant blends with temperature glide – dew point or bubble point
description: For R407C, R404A or R449A, one pressure has two saturation temperatures. Using the wrong one skews superheat and coil capacity.
loai: ky-thuat
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: moi-chat-hon-hop-truot-nhiet
canCu:
  - "ASHRAE Handbook – Fundamentals (2021), Chapter 29: Refrigerants and Chapter 30: Thermophysical Properties of Refrigerants"
  - "ANSI/ASHRAE Standard 34-2022 – Designation and Safety Classification of Refrigerants (zeotropic blends, R400 series)"
  - "CoolProp library 6.6 (Bell et al., 2014) – example data in this article"
---

A single-component refrigerant such as NH₃ or R134a boils at one fixed temperature at constant pressure. Zeotropic blends (the R400 series in ASHRAE 34) behave differently: one component boils first and another later, so the temperature rises during evaporation. That difference is called the temperature glide.

## Two temperatures at the same pressure

- **Bubble point:** the temperature at which the liquid starts to boil.
- **Dew point:** the temperature at which the last drop of liquid has evaporated.

Example, R407C at a dew point of −25 °C:

| State | Pressure | Temperature |
|---|---|---|
| Dew point | 1.73 bar | −25.0 °C |
| Bubble point at the same pressure | 1.73 bar | about −31.8 °C |

The glide is about 6.8 K. For R404A at −30 °C the glide is only about 0.7 K, so many people are used to ignoring it and carry that habit over to R407C.

## Which point to use for what

- **Suction superheat** is measured from the dew point.
- **Liquid subcooling** is measured from the bubble point at condensing pressure.
- **The nominal evaporating temperature** in a catalogue may be stated as dew point or as mean temperature; check which, because the two give different capacities.

## In the Thermodynamic properties lookup app

In the [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/), when you look up a blend the temperature entered is taken as the dew point. The result also shows the bubble point pressure, the bubble point temperature at the same pressure and the glide. The latent heat is taken between the bubble and dew points at the same pressure, which matches evaporation in a coil.
