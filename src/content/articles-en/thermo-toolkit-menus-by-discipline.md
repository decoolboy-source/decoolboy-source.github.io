---
title: Thermodynamic properties lookup reorganises its tools by discipline
description: The sidebar of the Thermodynamic properties lookup app (formerly AppThermoEngine) is now divided into six groups – Refrigeration, HVAC, Insulation, Electrical, Logistics and General reference – so you can find tools by the work you are doing.
loai: gioi-thieu
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: appthermoengine-menu-theo-chuyen-nganh
---

The [Thermodynamic properties lookup](/Toolkits/AppThermoEngine.html) app (formerly AppThermoEngine, repository Toolkits) contains more than a dozen small tools that used to be ordered by module number M1–M8. That order suited the developer but not the users: an electrical engineer had to scroll past the refrigeration items to reach voltage drop, and a refrigeration engineer had to remember that refrigerant piping was in M7.

## Six new groups

| Group | Tools |
|---|---|
| Industrial refrigeration | Refrigerant properties, Refrigerant piping, MYCOM compressor oil charge (opens the MYCOM app) |
| HVAC & Water | Moist air, Cooling load from flow, Water – air – gas pipe/duct sizing |
| Insulation & Cold stores | Pipe insulation and cold store panels |
| Electrical | Power and current, Cable voltage drop, Cable trays |
| Logistics | Pallet stacking, AS/RS robot cycle rate |
| General reference | Unit conversion, Standards Hub |

The old module code is still shown in small print at the end of each row, because Settings and the Standards Hub still use it to show where each standard applies.

## Related changes

- **Quick search with Ctrl+K** by the new group and tool names.
- **MYCOM compressor oil charge** has moved to the [MYCOM compressor selection](/en/tools/mycom-compressor-selection/) app, where the oil data sit directly with each model. The lookup app keeps only a link to it.
- **Older projects** that had a moved tool open now return to the lookup screen without an error.

## Getting the new version

If you have installed the app on a phone or computer, close it completely and reopen it to get the new version. Saved project data are kept. How to use each group is described in [User guide – Thermodynamic properties lookup](/en/articles/guide-thermodynamic-properties/).
