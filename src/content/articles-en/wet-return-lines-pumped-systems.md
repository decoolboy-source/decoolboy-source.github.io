---
title: Wet return lines in pumped liquid overfeed systems must be sized for two-phase flow
description: Sizing a wet return with the liquid density gives a pipe several times too small. An NH3 example at 200 kW shows the difference between DN15 and DN100.
loai: ky-thuat
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: ong-hoi-dich-he-bom-cap-dich
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 4: Liquid Overfeed Systems"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 2: Ammonia Refrigeration Systems (piping)"
  - "IIAR – Ammonia Refrigeration Piping Handbook"
---

In a pumped liquid overfeed system, the pump feeds the evaporators n times as much liquid as needs to evaporate. The surplus liquid returns to the separator together with the vapour through the wet return line. This is two-phase flow: most of the mass is liquid, but most of the volume is vapour.

## A common mistake

Dividing the total mass flow of the return by the liquid density to calculate velocity. Since NH3 vapour at −10 °C is about 270 times lighter than the liquid, this effectively ignores the whole vapour volume.

Example: NH3 system, 200 kW load, −10 °C evaporating, circulation rate n = 3:

| Method | Proposed pipe size |
|---|---|
| Using liquid density | DN15 |
| Two-phase flow with a pressure drop check | DN100 (velocity about 7.9 m/s, pressure drop equivalent to about 0.1 K) |

A DN15 return for 200 kW could not possibly work.

## How the Thermodynamic properties lookup app calculates it

The Refrigerant piping tool in the [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/) works as follows:

- **The return vapour quality** is taken as 1/n: at the evaporator outlet, the evaporated fraction is one n-th of the liquid pumped in.
- **A homogeneous model** gives the density and viscosity of the two-phase mixture, and the pressure drop is calculated with Darcy–Weisbach.
- **The pressure drop is checked as a drop in saturation temperature** on the suction side, as for dry suction lines.

The homogeneous model is a preliminary estimate. Wet returns with risers need an additional check that liquid does not collect at the bottom of the riser. Compare with the pipe sizing tables in the IIAR handbook before finalising the design.
