---
title: User guide – Thermodynamic properties lookup
description: How to find and use the tools in the six groups Industrial refrigeration, HVAC & Water, Insulation & Cold stores, Electrical, Logistics and General reference; saving projects and exporting data.
loai: huong-dan
congCu: tra-cuu-nhiet-dong
ngayDang: 2026-12-10
vi: huong-dan-tra-cuu-nhiet-dong
---

[Thermodynamic properties lookup](/Toolkits/AppThermoEngine.html) (formerly AppThermoEngine) is a set of quick reference tools for refrigeration, HVAC and MEP engineers. Note that the full path is `/Toolkits/AppThermoEngine.html`; the repository has no default page.

## Finding a tool

The sidebar is divided into six groups by discipline:

| Group | Tools |
|---|---|
| Industrial refrigeration | Refrigerant properties, Refrigerant piping, MYCOM compressor oil charge (opens the MYCOM app) |
| HVAC & Water | Moist air, Cooling load from flow, Water – air – gas pipe/duct sizing |
| Insulation & Cold stores | Pipe insulation, condensation prevention, cold store panel thickness |
| Electrical | Power and current, Cable voltage drop, Cable trays |
| Logistics | Pallet stacking, AS/RS robot cycle rate |
| General reference | Unit conversion, Standards Hub |

Press **Ctrl+K** (or use the search box) to type a tool or group name. On a phone the menu sits in the bottom bar.

## Using the most common tools

- **Refrigerant properties:** choose the refrigerant and saturation temperature. For blends (R404A, R407C, R449A…), the temperature entered is the dew point; the result also shows the bubble point and the temperature glide. See [Refrigerant blends with temperature glide](/en/articles/zeotropic-refrigerant-glide/).
- **Refrigerant piping:** choose the line type (suction, discharge, liquid, wet return of a pumped system), load and temperature; the app proposes a pipe size from the pressure drop expressed as a drop in saturation temperature and checks velocity. See [Sizing refrigerant pipes by pressure drop](/en/articles/refrigerant-pipe-sizing-by-pressure-drop/).
- **Insulation, condensation prevention:** choose the jacket type to get the right surface coefficient; for cold store panels, enter the target heat flux and the app takes the larger thickness of the two criteria. See [Cold store panel thickness](/en/articles/cold-room-panel-thickness/).
- **Cable voltage drop:** choose the insulation type (PVC/XLPE) and load type (lighting/power) to compare against the right limit. See [Voltage drop must use conductor resistance at operating temperature](/en/articles/voltage-drop-resistance-operating-temperature/).

Each result states its calculation basis directly below. Results outside the range of the saturation table carry their own warning.

## Projects and data

- **Projects** tab: create a project to save calculations by job.
- **Export data (.json)** and **Import data (.json)** are on the Projects tab; when importing, the app asks whether to Merge or Replace and confirms before writing.

## Note

The saturation table gives saturated states only. Superheated vapour, subcooled liquid or a full cycle still need software with a complete equation of state or the equipment manufacturer's software.
