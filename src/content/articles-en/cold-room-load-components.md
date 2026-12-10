---
title: What makes up a cold room refrigeration load
description: The six load groups of a cold room – transmission, product, infiltration, internal loads, evaporator fans and defrost – and where they are most often under- or over-estimated.
loai: ky-thuat
ngayDang: 2026-12-10
vi: thanh-phan-tai-lanh-kho-lanh
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 24: Refrigerated-Facility Loads"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 19: Thermal Properties of Foods"
  - "Gosney W.B., Olama H.A.L. (1975). Heat and enthalpy gains through cold room doorways. Proceedings of the Institute of Refrigeration, Vol. 72"
  - "ISO 6946:2017 – Building components and building elements – Thermal resistance and thermal transmittance"
---

The refrigeration capacity of a cold room is not a figure read from a table per m³. It is the sum of several heat flows, each with its own source and its own way of being reduced. Calculating them separately leads to correctly sized equipment and shows where money spent will cut the electricity bill.

## Six load groups

Chapter 24 of the ASHRAE Refrigeration Handbook divides the load into the following groups.

### 1. Transmission through the envelope

Heat flows through walls, ceiling and floor as Q = U·A·Δt, where U is the thermal transmittance of the construction (W/m²K), A the area and Δt the temperature difference across it. The U-value of a panel follows ISO 6946 from its thickness, core conductivity and surface resistances.

Two common mistakes:

- **Using the outdoor air temperature for every surface.** A wall next to a chilled corridor, a ceiling under a sun-heated metal roof and a floor on the ground see very different temperature differences. Roofs and sun-facing walls need an allowance for solar gain.
- **Ignoring the floor.** A freezer floor sits on insulation with an anti-frost heating system (see [Underfloor heating for freezer stores](/en/articles/freezer-floor-heating/)); heat from the floor is still part of the load.

### 2. Product

When product enters warmer than the room, the room must remove the sensible heat above freezing, the latent heat of freezing (if it is taken below its freezing point) and the sensible heat below freezing. ASHRAE writes this as:

Q = m·[c₁·(t₁ − t_f) + h_if + c₂·(t_f − t₃)]

where m is the mass received in the calculation period, c₁ and c₂ are the specific heats above and below freezing, h_if the latent heat of fusion and t_f the initial freezing temperature. These properties are taken for each food in Chapter 19. Fresh fruit and vegetables also give off **heat of respiration**; packaging and pallets bring heat in as well.

The biggest mistake here is a confusion of roles: **a storage room is not a freezer**. If goods arrive at −18 °C the product load is small; if unfrozen goods are put into a storage room, it will not hold temperature for the rest of the stock.

### 3. Infiltration through doors

Every time a door opens, cold dense air flows out at the bottom and warm humid air flows in at the top. ASHRAE uses the Gosney and Olama model, in which the load depends on door area and height, the enthalpy and density difference between the two sides, the door-open time and the effectiveness of the protection (strip curtains, air curtains, air-lock doors). In logistics stores with constant traffic this is often the largest component, and the easiest to reduce: vestibules, high-speed doors, strip curtains.

Humid air entering the room also brings **water vapour**, which freezes on the evaporators and increases the defrost load.

### 4. Internal loads

People, lighting, forklifts and equipment operating in the room. ASHRAE gives the heat released per person as increasing at lower room temperature, q = 272 − 6·t (W per person, t in °C): at −20 °C each person releases about 390 W. Lights and electric forklifts are taken from their power and operating hours.

### 5. Evaporator fans

All the electrical power of the evaporator fans ends up as heat in the room. In large freezer stores with fans running 24 hours this is not small.

### 6. Defrost

Only part of the heat supplied for defrosting actually melts frost; the rest warms the coil and escapes into the room, which then has to be removed after each defrost. Defrost methods and frequency are covered in the Vietnamese article [Xả băng dàn lạnh](/bai-viet/xa-bang-dan-lanh/).

## From daily load to machine capacity

The components are summed per day (kWh/day) and divided by the **design running hours** per day to get the required capacity. Running hours are less than 24 to leave time for defrost and reserve capacity for pull-down after a large intake. ASHRAE recommends a safety factor, typically about 10 %, for differences between design assumptions and actual operation.

The key point is that the safety factor is applied **once, at the end**. If every component has already been rounded up with its own margin, adding another 10 % gives an oversized plant that runs at part load most of the time.

## Reading the result table

With a component breakdown, look at the shares:

- Transmission dominates: review panel thickness and roof shading.
- Infiltration dominates: review door openings, vestibules, high-speed doors.
- Product dominates: check whether the storage room is being asked to do a freezer's job.

The [Cold room heat load](/en/tools/cold-room-heat-load/) tool calculates all six groups according to ASHRAE Chapter 24 and shows the share of each.
