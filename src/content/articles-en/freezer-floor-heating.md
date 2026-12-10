---
title: Underfloor heating for freezer stores – preventing ground freezing and frost heave
description: A freezer running continuously below 0 °C slowly freezes the ground beneath it, lifting and cracking the floor. Floor insulation only slows this down; a freezer floor needs a heat source underneath.
loai: ky-thuat
ngayDang: 2026-12-10
vi: suoi-nen-kho-dong
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 23: Refrigerated-Facility Design (Floor Construction, Frost Heave)"
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 24: Refrigerated-Facility Loads (heat gain through floors)"
---

A −25 °C freezer store can run normally for several years and then suddenly show a cracked floor, jammed doors and leaning pallet racks. A common cause is **frost heave**. Chapter 23 of the ASHRAE Refrigeration Handbook treats it as a mandatory design consideration for floors of rooms below 0 °C.

## Why the ground freezes

Floor insulation reduces the heat flow from the ground into the room but does not stop it. With the room running cold continuously, the ground loses heat little by little and its temperature falls over months and years. When the 0 °C line reaches moist soil, the water in it freezes. More water is drawn up from below, forming growing ice lenses that push the floor up. Finer, wetter soil and a higher water table make heave worse.

Thicker insulation only **delays** the process; it does not prevent it. A freezer therefore needs a **heat source** below the insulation that keeps the ground above 0 °C.

## Heating options

ASHRAE describes the following:

| Option | Principle | Notes |
|---|---|---|
| Ventilated pipes | Pipes in the sub-base carry outdoor air that brings heat in | Suits warm climates all year; pipes must be kept clear and protected from water and pests; fans may be added |
| Warm fluid pipes (glycol) | Glycol circulates in pipes under the floor | Can use waste heat from the refrigeration plant (oil cooling, condensing heat) so running cost is low; needs a standby pump |
| Electric heating cable | Resistance cable laid in a screed below the insulation | Simple and easy to control; uses electricity; install spare cables because they cannot be replaced after the slab is poured |

In a hot humid climate such as southern Vietnam, natural ventilated pipes may be enough for a small store, but on a large floor the air cools along long pipes and the middle of the floor can still fall below 0 °C. Glycol heated by waste heat is usually the most sensible option for an NH₃ plant that has that heat available.

## Floor build-up

From top to bottom, a typical freezer floor has:

1. Structural concrete slab with a wear-resistant surface.
2. **Vapour barrier** – on the warm side of the insulation, which here is underneath, so ground moisture does not enter the insulation.
3. Load-bearing insulation (XPS boards or equivalent), thickness by heat flow calculation.
4. Layer containing the heating pipes or cables.
5. Compacted granular sub-base and soil.

Insulation and vapour barrier must be continuous and sealed to the wall insulation at the wall base. Thermal bridges at column bases, machine foundations and dock-leveller pits are where local freezing is most likely.

## Monitoring

Install **temperature sensors** in the sub-base at several points, especially mid-floor and near thermal bridges, connected to the control system. Floor temperature is a long-term trend: a point that drops month after month signals a blocked pipe, a failed pump or a broken cable, to be fixed before the ground freezes.

## Including it in the load

Part of the heat from the heating system passes up through the insulation and becomes refrigeration load. When calculating floor transmission, take the temperature below the insulation as the temperature the heating layer maintains, not the natural ground temperature. The [Cold room heat load](/en/tools/cold-room-heat-load/) tool lets you enter floor insulation separately from walls and ceiling.
