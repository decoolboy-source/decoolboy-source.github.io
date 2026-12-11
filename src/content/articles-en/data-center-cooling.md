---
title: Data center cooling to the ASHRAE temperature ranges
description: IT equipment is cooled according to its inlet air temperature, with a recommended range of 18–27 °C. The load is almost entirely sensible, and keeping hot and cold air from mixing matters more than adding cooling capacity.
loai: ky-thuat
ngayDang: 2026-12-10
vi: lam-mat-trung-tam-du-lieu
canCu:
  - "ASHRAE TC 9.9 (2021). Thermal Guidelines for Data Processing Environments, 5th edition (recommended range 18–27 °C, classes A1–A4)"
  - "ASHRAE Handbook – HVAC Applications (2023), Data Centers and Telecommunication Facilities chapter"
  - "ISO/IEC 30134-2:2016 – Data centres – Key performance indicators – Part 2: Power usage effectiveness (PUE)"
---

A server room is cooled for the equipment, not for people. The design question is therefore not "what temperature is the room" but "**what temperature is the air entering the servers**", and how that air reaches the equipment.

## The ASHRAE temperature ranges

The ASHRAE TC 9.9 Thermal Guidelines set a **recommended range for equipment inlet air temperature of 18–27 °C**, with wider allowable classes (class A1 is 15–32 °C) for short periods. Humidity is specified by dew point and relative humidity, also measured at the equipment air inlet.

Two important consequences:

- **No need for deep cooling.** Keeping the inlet air at the upper end of the recommended range allows a higher chilled water or evaporating temperature, improving chiller efficiency and extending the hours of free cooling where the climate allows.
- **Measure in the right place.** A sensor in the return air to the cooling unit measures the hot air behind the servers, not the equipment inlet air. Control should be based on supply air or rack inlet temperature.

## Heat load

Almost all the electrical power supplied to IT equipment becomes heat in the room. Add the losses of UPS and power distribution, lighting, people and transmission through the envelope. The latent load is very small because there are few regular occupants and little fresh air, so the **sensible heat ratio is close to 1**. Data center cooling equipment (CRAC, CRAH, in-row coolers) is designed for a high sensible ratio; ordinary comfort air conditioning units would dehumidify unnecessarily and fall short on sensible capacity.

The actual IT load is usually lower than the nameplate rating and grows in stages as equipment is installed. The design should be modular with an expansion plan, rather than installing the full final capacity at once.

## Separating hot and cold air

The common layout is **cold aisle – hot aisle**: rack rows face each other to form a cold aisle and back onto each other to form a hot aisle. When hot air circulates back to the server inlets (recirculation) or cold air returns to the cooling units without passing through the equipment (bypass), the cooling units have to run colder and move more air while hot spots remain.

Measures, in order of effectiveness:

1. **Contain the cold aisle or the hot aisle** (containment).
2. **Close empty rack spaces** with blanking panels and seal cable openings in the raised floor.
3. **Place supply air outlets in the cold aisle**, never in the hot aisle.

## Measuring efficiency with PUE

ISO/IEC 30134-2 defines **PUE** as the total energy of the whole data center divided by the energy of the IT equipment, measured over a year. The closer PUE is to 1, the smaller the share of energy used for cooling and infrastructure. Comparing PUE between facilities only makes sense with the same measurement method and at the same load stage.

## Redundancy

Data centers usually require redundancy in cooling equipment (N+1, 2N) and in the power supply to the cooling plant. The level of redundancy is the client's requirement according to the facility's reliability tier and must be settled before choosing the number and size of units.

The [Cleanroom and data center cooling load](/en/tools/cleanroom-data-center-cooling-load/) app has a data center space type with a reference table of electrical equipment loads; see the [user guide](/en/articles/guide-cleanroom-data-center-cooling-load/).
