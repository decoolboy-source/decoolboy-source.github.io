---
title: Selecting evaporative condensers by heat rejection and wet bulb temperature
description: An evaporative condenser must reject the refrigeration load plus the compressor power, and its real capacity depends on the gap between condensing temperature and wet bulb temperature. How to read the correction factor table in a catalogue.
loai: ky-thuat
ngayDang: 2026-12-10
vi: chon-dan-ngung-bay-hoi
canCu:
  - "ASHRAE Handbook – HVAC Systems and Equipment (2024), Condensers chapter (Evaporative Condensers)"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 2: Ammonia Refrigeration Systems (condensing equipment, noncondensable gases)"
  - "QCVN 02:2022/BXD – Natural condition data for construction (design temperature and humidity)"
---

The evaporative condenser is the main heat rejection device of an industrial NH₃ plant: water is sprayed over a tube bundle, a fan blows air through, part of the water evaporates and carries the heat away. Selecting one takes two steps: find out **how much heat must be rejected**, then convert it to the catalogue's **nominal capacity** for the actual conditions.

## Step 1: heat rejection

By energy balance, the heat the condenser must reject equals the heat taken in at the evaporators plus the energy the compressors put into the refrigerant:

Q_k = Q₀ + P

- Q₀: total cooling capacity of the compressors at design conditions.
- P: compressor shaft power (open compressors) or electrical input (hermetic and semi-hermetic compressors, where the motor heat enters the refrigerant).

Two adjustments are often missed:

- **Oil-cooling heat** of screw compressors. If the oil is cooled by water or glycol rejected elsewhere (not through the condenser), subtract it from Q_k. If the oil is cooled by refrigerant (thermosiphon, liquid injection), the oil heat still goes to the condenser.
- **Systems with several temperature levels:** add up every compressor running simultaneously at design conditions, including the high stage of a two-stage system (the high stage already carries the low stage's heat).

Take Q_k from the manufacturer's compressor data at the actual evaporating and condensing conditions. The heat-rejection calculator in the [Refrigeration handbook](/en/tools/refrigeration-handbook/) can read the compressor-selection basket of the manufacturer apps to add it up quickly.

## Step 2: design conditions

The capacity of an evaporative condenser depends mainly on the **gap between the condensing temperature and the wet bulb temperature** of the air entering the unit, and hardly at all on the dry bulb temperature. The smaller the gap, the larger the unit must be.

- **Design wet bulb temperature** comes from the site's climate data (QCVN 02:2022/BXD), at the level of assurance matching the project's requirements. Add the effect of warm air recirculation if the unit stands close to a wall, close to other units or in a recess.
- **Design condensing temperature** is an economic choice: a lower condensing temperature saves compressor power but needs a larger, more expensive condenser.

## Step 3: correction factors

The catalogue gives a **nominal capacity** at one standard condition (one condensing – wet bulb pair, one refrigerant) and a **correction factor table** for other temperature pairs. Manufacturers present it in two ways, and misreading it means selecting the wrong size:

- A factor **multiplied by the heat rejection** to give the nominal capacity to select (greater than 1 when conditions are worse than standard).
- A factor **multiplied by the nominal capacity** to give the capacity at actual conditions (less than 1 when conditions are worse than standard).

Always read the table's notes to see which method the manufacturer uses. Many manufacturers also have a separate factor for the refrigerant (NH₃ differs from HFC) because the same unit gives a different heat transfer coefficient with a different refrigerant.

Example sequence: heat rejection 1,000 kW, condensing 35 °C, wet bulb 28 °C. Read the factor at the pair (35; 28) in the manufacturer's table; if it is a factor applied to heat rejection, the nominal capacity to select is 1,000 kW times that factor; choose a model with a nominal capacity equal to or greater than that. If the temperature pair is not in the table, interpolate between neighbouring cells; if it is outside the table, ask the manufacturer.

## Other things to check

- **Noncondensable gases** (air drawn in where the system runs below atmospheric pressure) raise the condensing pressure; even a correctly sized condenser will then run at high pressure. An air purger is needed.
- **Water:** water quality, blowdown and biological treatment directly affect long-term capacity (see [Evaporative condenser water](/en/articles/evaporative-condenser-water-blowdown/)).
- **Part-load seasons:** control the fans with variable speed drives on condensing pressure, but keep a minimum condensing pressure high enough for the expansion valves and hot gas defrost to work.

The [WXR](/en/tools/wxr-equipment/), [Heng An](/en/tools/heng-an-equipment/), [OceanBlue](/en/tools/oceanblue-equipment/), [EVAPCO](/en/tools/evapco-equipment/) and [BAC](/en/tools/bac-equipment/) equipment selection apps interpolate each manufacturer's correction factor table in exactly the way that manufacturer presents it.
