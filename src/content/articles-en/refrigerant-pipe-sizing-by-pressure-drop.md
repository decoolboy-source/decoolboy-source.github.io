---
title: Size refrigerant pipes by pressure drop, not by velocity
description: Water pipes can be sized by a velocity range; refrigerant pipes cannot. The right criterion is the pressure drop expressed as a drop in saturation temperature.
loai: ky-thuat
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: ong-moi-chat-chon-theo-ton-that
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 1: Halocarbon Refrigeration Systems (Refrigerant Line Sizing)"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 2: Ammonia Refrigeration Systems (Piping)"
  - "IIAR – Ammonia Refrigeration Piping Handbook"
---

Chilled water, condenser water and air ducts are usually sized so that velocity falls within a recommended range. That is not enough for refrigerant pipes.

## Why velocity is not the criterion

Pressure drop in the suction line makes the pressure at the compressor inlet lower than in the evaporator. The compressor has to work at a lower evaporating temperature, so capacity falls and power rises. The same pressure drop affects the saturation temperature very differently depending on the refrigerant and the operating temperature.

ASHRAE therefore sizes refrigerant lines by **the pressure drop expressed as a drop in saturation temperature** (K), usually allowing about 1 K for each suction and discharge line. Velocity is only a secondary condition: high enough to carry oil back to the compressor in risers, not so high as to cause noise and liquid hammer.

## A criterion for each line

- **Suction line:** pressure drop equivalent to about 1 K, plus a minimum velocity for oil return in risers (for halocarbon systems).
- **Discharge line:** pressure drop equivalent to about 1 K.
- **Liquid line:** avoid pressure drops that cause flashing before the expansion valve (flash gas), especially when the line rises.
- **Wet return of a pumped system:** two-phase flow; see [Wet return lines in pumped liquid overfeed systems](/en/articles/wet-return-lines-pumped-systems/).

## In the Thermodynamic properties lookup app

Two tools in the [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/) are kept separate according to the right criterion:

- **Water, air and gas pipe/duct sizing** (HVAC & Water group) no longer includes refrigerant line types. Older projects that had selected those types are switched to water/glycol.
- **Refrigerant piping** (Industrial refrigeration group) calculates the pressure drop with Darcy–Weisbach and the Colebrook friction factor (Swamee–Jain approximation), converts it to a drop in saturation temperature and also checks velocity.

The refrigerant mass flow in the tool is currently calculated as load divided by latent heat, without adding the flash gas formed at expansion. The actual flow in suction and discharge lines is therefore slightly larger, and the app notes this on screen.
