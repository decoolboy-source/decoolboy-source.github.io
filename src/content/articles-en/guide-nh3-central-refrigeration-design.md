---
title: User guide – NH₃ central refrigeration design
description: How to work through the tool's four stations – NH₃ refrigeration cycle, vessel sizing, pressure vessel strength check, cost estimate – from one shared project, and how to back up so no data is lost.
loai: huong-dan
congCu: thiet-ke-kho-lanh-nh3
ngayDang: 2026-12-10
vi: huong-dan-thiet-ke-kho-lanh-nh3
---

[NH₃ central refrigeration design](/IrsWorkflows/Hub_Shell.html) consists of four tools (called stations) inside one coordinating shell (the Hub). When a station finishes, the Hub passes its data to the next station and opens a preview screen; the user only has to check and confirm.

## The four stations

| Station | What it does | Data passed on |
|---|---|---|
| 1 · NH₃ refrigeration cycle | Cycle, compressor, condenser and auxiliary equipment selection | To Stations 2 and 4 |
| 2 · NH₃ vessel sizing | Preliminary size of receivers, intercoolers, economizers | To Station 3 |
| 3 · Pressure vessel strength | Shell, head and nozzle thickness, external pressure to ASME/TCVN | To Station 4 |
| 4 · Cost estimate | Quantities, investment and operating cost | End point |

The **Overview** screen summarises the state of each station: no data, ready to receive, pass, warning or fail.

## Starting a project

1. Open the Hub and click **New project** on the Overview (or the ☰ button on the toolbar to open the project list).
2. A project is shared by all four stations; the project list is managed by Station 1. Renaming, duplicating or deleting here applies to all four stations.
3. The Hub opens Station 1 for data entry.

If the store loads have already been calculated with [Cold room heat load](/en/tools/cold-room-heat-load/), use the **Export → RefrigDesignNH3** button in that app to send the loads and evaporating temperatures to Station 1 instead of entering them again.

## Working through the stations

1. **Station 1:** enter the evaporating temperature levels and refrigeration loads and the condensing conditions, then select compressors and condensers. When you export, the Hub moves on to Station 2 and quietly sends the figures to Station 4.
2. **Station 2:** preview the data received from Station 1, confirm, then review the vessel sizes. The station runs a Pass / Warning / Fail review before allowing export.
3. **Station 3:** check the strength of each sized vessel, including nozzles and external pressure.
4. **Station 4:** totals quantities, investment and operating cost.

Each station can still be opened on its own when only one step is needed, for example checking the strength of an existing vessel. For a single vessel where you need thickness, volume and weight quickly, also use the [Pressure vessel calculator](/en/tools/pressure-vessel-calculator/).

## Backup

Stations 1 and 3 save automatically in the browser; **Stations 2 and 4 do not**, and the Hub warns you if you leave the page without a backup. Use **Project → Back up now** to export one file containing the data of all four stations, and **Restore from backup file** when moving to another device.

## Notes

- The confirmation step at each station is a deliberate safety check: the Hub does not skip it, and the engineer must review the data received.
- Each station states its calculation basis on screen and in the exported report.
- The results are a preliminary design; the design documents for pressure vessels and the NH₃ system must still be independently reviewed and inspected as required by regulations.
