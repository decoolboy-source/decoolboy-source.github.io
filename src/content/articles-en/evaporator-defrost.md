---
title: Evaporator defrost – methods and common mistakes
description: Comparing air, electric, hot gas and water defrost; when to start and end a defrost, and the safety points of hot gas defrost in NH₃ systems.
loai: ky-thuat
ngayDang: 2026-12-10
vi: xa-bang-dan-lanh
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 14: Forced-Circulation Air Coolers (Defrosting)"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 2: Ammonia Refrigeration Systems (hot gas defrost)"
  - "IIAR Bulletin 116 – Avoiding Component Failure in Industrial Refrigeration Systems Caused by Abnormal Pressure or Shock"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 24: Refrigerated-Facility Loads (defrost load)"
---

When the coil surface is below 0 °C and below the dew point of the room air, water vapour in the air freezes onto the fins. The frost both insulates and blocks the air passages, so the airflow and coil capacity fall steadily. Regular defrosting is essential for freezers and most chill stores.

## Where the moisture comes from

Frost on the coil comes mainly from **humid air entering through doors**, plus moisture from unpackaged product, people and floor washing water. The most effective way to reduce the defrost load is therefore at the door: airlocks, high-speed doors, curtains and keeping doors closed (see [What makes up a cold room refrigeration load](/en/articles/cold-room-load-components/)).

## Methods

Chapter 14 of the ASHRAE Refrigeration Handbook describes the following:

| Method | How it works | Used when |
|---|---|---|
| Air (off-cycle) | Refrigerant feed stops, fans keep running, room air melts the frost | The room is sufficiently above 0 °C |
| Electric | Heaters fitted in the coil and drain pan | Small coils, HFC systems, where hot gas is not available |
| Hot gas | Hot refrigerant vapour from the compressor discharge is fed into the coil | Industrial NH₃ and CO₂ systems, large central HFC systems |
| Water | Water is sprayed over the outside of the coil | Large coils, rooms with good drainage; the water lines must be protected from freezing |

Hot gas defrost uses the system's own waste heat and is fast, so it is the most common in industrial refrigeration. Electric defrost is simple but uses more energy and is slower.

## When to start and end

- **Starting** on a timer (a number of times per day) is simple but defrosts when not needed and too seldom when doors are opened a lot. **Demand defrost** – based on air pressure drop across the coil, the air-to-refrigerant temperature difference or an optical signal – cuts unnecessary defrosts.
- **Ending** on temperature (a sensor on the coil or the temperature of the condensate leaving the coil), with a maximum time as backup. Ending on time alone usually defrosts too long and releases excess heat into the room.
- After defrost there is a **drip-down** period (so the water drains completely and does not refreeze on the fins) before refrigeration resumes, and a **fan delay** until the coil is cold again, so warm vapour and water droplets are not blown into the room.

## Safety of hot gas defrost in NH₃ systems

Defrost is when the coil moves between two very different pressure and temperature states. The most serious incidents in NH₃ systems involve **hydraulic shock** (liquid or vapour driven hard into pipes, valves closing suddenly) and **condensation-induced shock** when hot gas meets cold liquid. IIAR Bulletin 116 analyses these mechanisms. The basic design points:

- **Pump out the liquid** from the coil before admitting hot gas.
- **Admit hot gas gradually** (soft-opening valves or a low-pressure stage first) instead of applying full pressure at once.
- **Bleed down gradually** to suction pressure after defrost, before opening the main suction valve.
- **A defrost pressure regulator** keeps the coil pressure high enough to melt the frost and no higher than necessary.
- **Drain pans and drain lines** are heated and slope out of the cold area so the water does not refreeze.

These steps are a valve sequence that must be written clearly into the control logic and checked during commissioning.

## Including it in the load

Defrost heat does not only melt frost; part of it warms the coil mass and is released into the room. When calculating the load, add this heat to the daily load and subtract the defrost time from the design running hours. In the [Cold room heat load](/en/tools/cold-room-heat-load/) app, the electric defrost heater power is entered together with the evaporator fan power.
