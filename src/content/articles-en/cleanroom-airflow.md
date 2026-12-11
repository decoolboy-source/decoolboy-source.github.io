---
title: Cleanroom airflow – set by the cleanliness class, not just the heat load
description: A cleanroom needs far more air than is needed to remove heat. As a result, supply air temperature, AHU arrangement, return air and pressure differences between classes must be designed differently from ordinary air conditioning.
loai: ky-thuat
ngayDang: 2026-12-10
vi: luu-luong-gio-phong-sach
canCu:
  - "ISO 14644-1:2015 – Cleanrooms and associated controlled environments – Part 1: Classification of air cleanliness by particle concentration"
  - "ISO 14644-4:2022 – Part 4: Design, construction and start-up"
  - "EU GMP Annex 1 (2022) – Manufacture of Sterile Medicinal Products (grades A–D, grade A air velocity, 10–15 Pa pressure difference, recovery time)"
  - "ASHRAE Handbook – HVAC Applications (2023), Clean Spaces chapter"
  - "ASHRAE Handbook – Fundamentals (2021), Chapter 1: Psychrometrics"
---

For an office or factory, the supply airflow is calculated from the sensible heat load and the temperature difference between supply air and room. A cleanroom works the other way round: the airflow is first set by the need to **dilute and sweep away particles**, and only then is it checked for heat removal.

## Cleanliness class and airflow

ISO 14644-1 classifies cleanrooms by the permitted **particle concentration** in the air; it does not specify airflow. The airflow needed to reach that concentration depends on the particle sources (people, machines, process), filter efficiency and the air distribution pattern; ISO 14644-4 and the Clean Spaces chapter of the ASHRAE HVAC Applications handbook give design guidance.

For sterile medicinal products, EU GMP Annex 1 defines four grades A–D and gives some specific guidance values:

- **Grade A** uses unidirectional (laminar) flow, with a guidance air velocity at the working position of **0.36–0.54 m/s**.
- **The pressure difference between adjacent rooms of different grades** is **10–15 Pa** as guidance, with the cleaner room at the higher pressure.
- **Recovery time** after the particle source stops, back to the at-rest limit, is **15–20 minutes** as guidance; this test usually determines the air change rate of grades B, C and D.

For the more demanding classes, the airflow required by cleanliness is often several times the airflow needed for heat removal.

## Consequences for HVAC design

**Small supply temperature difference.** When the supply airflow is much larger than the load-based airflow, the supply air only needs to be a few degrees cooler than the room. If all that air passes through a cold coil for dehumidification, the room is overcooled and must be reheated, wasting energy.

**Separate recirculated air from treated air.** A common arrangement: an AHU (or PAU) treats and dehumidifies the fresh air, recirculation fans or FFUs (fan filter units) move the large airflow through HEPA filters to maintain cleanliness, and a dry coil removes the remaining sensible heat. The dehumidifying coil then handles only the air that needs it.

**Check humidity on the psychrometric chart.** Cleanrooms often have tight humidity requirements. The supply air state must meet both the sensible and the moisture load; calculate it with the moist air relations in Chapter 1 of ASHRAE Fundamentals, not with fixed ratios.

**Pressurisation air.** To hold the pressure difference, the supply air must exceed return and exhaust air by the amount leaking through door gaps, ceiling joints and wall penetrations at the design pressure difference. The leakage depends on how tight the room is; frequently opened doors make the pressure fluctuate and need airlocks.

**Fans and filters.** Large airflows through HEPA filters have a high pressure drop that rises as the filters load. Select fans for the pressure at the end-of-life dirty filter condition and use variable speed drives to keep the airflow constant.

## The heat load must still be calculated in full

A large airflow does not mean a small heat load. Production equipment, lighting, people in cleanroom garments and especially the **fan heat** of the large airflow all add to the load. The heat from recirculation fans and FFUs is released inside the conditioned zone and must be added to the cooling coil load.

The [Cleanroom and data center cooling load](/en/tools/cleanroom-data-center-cooling-load/) app calculates the airflow by both criteria, takes the governing value and then calculates the pressurisation airflow through door gaps; see the [user guide](/en/articles/guide-cleanroom-data-center-cooling-load/) for the steps. The specific cleanliness, pressure difference and humidity requirements of each project must come from the user requirement specification (URS) and the standards the project applies.
