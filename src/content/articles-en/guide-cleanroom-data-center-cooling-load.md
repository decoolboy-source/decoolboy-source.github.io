---
title: User guide – Cleanroom and data center cooling load
description: Create a project, enter heat loads for a cleanroom, data center or electrical room, calculate airflow, ductwork, select equipment and export the report.
loai: huong-dan
congCu: tai-nhiet-hvac
ngayDang: 2026-12-10
vi: huong-dan-tai-nhiet-hvac
---

[Cleanroom and data center cooling load](/ACHLCaculation/) (formerly MultiHVAC Calculator) serves three kinds of space with their own requirements: cleanrooms, data centers and electrical rooms / switchrooms. Why each kind must be calculated differently is explained in [Cleanroom airflow](/en/articles/cleanroom-airflow/) and [Data center cooling to the ASHRAE temperature classes](/en/articles/data-center-cooling/).

## Layout

| Tab | Used for |
|---|---|
| Project | Project information, managing several projects |
| Heat load | Enter each room and its heat sources; calculate load, airflow, pressurisation and select equipment |
| Calculation | Duct design: duct sizes, material, insulation, friction loss, condensation check, noise, required fan pressure |
| Database | Reference tables for electrical equipment, climate, AHU/FCU/PAU catalogues, room types and pressure groups; Export/Import |
| Report | PDF and Excel report |

On a phone the tabs sit in the bottom bar with short labels (Load, Data…). The ⋯ menu holds the Guide, Quick help, Settings, About and the language switch.

## Steps

1. **Project tab:** enter the project name, address, preparer, date and revision. The location determines the outdoor climate data.
2. **Heat load tab:** choose the room type (cleanroom, data center, electrical room), enter dimensions, required temperature – humidity, people, lighting and equipment. For electrical rooms and data centers, use the electrical equipment heat load table so that no panel, UPS or transformer is missed. Add a row for each room. This tab gives the cooling load, the airflow (by load or by cleanliness class, whichever governs), the pressurisation airflow through door gaps and suggested equipment (AHU, FCU, PAU…) from the catalogue.
3. **Calculation tab (duct design):** the **Import airflow from the Heat load tab** section takes the calculated airflow (or enter it manually); then fill in the **duct branch table** to get duct sizes, friction loss, the duct surface condensation check, noise and the required fan pressure.
4. **Report tab:** view, print or save as PDF, export to Excel.

The **Diagnostics** box shows PASS or WARNING for each part. The app saves automatically after every change.

## Backup and moving to another device

Go to **Database → Export / Import project data**. The exported file does not include the Quick help API key (if one is set).

## Notes

- The room type and pressure group lists are suggestions; the project requirements (cleanliness class, pressure differential, air change rate) must come from the client's requirements and the applicable standards.
- The app's core formulas are covered by automated tests, but the results are still preliminary.
