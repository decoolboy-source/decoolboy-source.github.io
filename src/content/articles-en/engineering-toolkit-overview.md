---
title: The calculation and lookup tools available
description: Twenty web apps for refrigeration and HVAC engineers – cold room load, NH₃ system design, pressure vessel strength, compressor and equipment selection – usable on a phone and offline.
loai: gioi-thieu
ngayDang: 2026-11-15
ngayCapNhat: 2026-12-10
vi: bo-cong-cu-tinh-toan
---

In my daily work I need quick calculations on site, in meetings or when no computer is at hand. Familiar spreadsheets are awkward on a phone, so I have gradually written a set of web apps for the most repetitive tasks. This article goes through each group of tools; each tool also has its own user guide in the [Articles](/en/articles/) section.

## What the tools have in common

- **They run straight in the browser,** with no software to install and no account to create.
- **They can be installed like apps** (PWA) on phones and computers.
- **They work offline** after the first visit.
- **Your data stay on your device.** Project information you enter is not sent to any server; to move to another device, use each tool's `.json` file export/import.
- **A consistent interface:** the same colours and fonts, light/dark following the device. The main tabs run Project · Calculation · Report; on a phone the tabs sit in the bottom bar.
- **Reports open inside the app,** with Back to app and Print / Save PDF buttons, without opening extra windows.

## Calculation and design

- [Cold room heat load](/en/tools/cold-room-heat-load/): store refrigeration load component by component, with a library of more than 230 food products and climate data for 63 provinces, PDF and Excel reports.
- [NH₃ central refrigeration design](/en/tools/nh3-central-refrigeration-design/): four stations linked into one workflow – NH₃ refrigeration cycle, NH₃ vessel sizing, pressure vessel strength, cost estimate. Each station's results pass automatically to the next; each station can still be used on its own.
- [Pressure vessel calculator](/en/tools/pressure-vessel-calculator/): shell and head thickness to TCVN 8366 or ASME VIII-1, volume by liquid level, weight and plate to order.
- [Cleanroom and data center cooling load](/en/tools/cleanroom-data-center-cooling-load/): heat load, airflow, ductwork and equipment selection for cleanrooms, data centers and electrical rooms.
- [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/) (formerly AppThermoEngine): saturation properties of 16 refrigerants, moist air, refrigerant piping, insulation, cable voltage drop and some logistics tools.

## Compressor selection

Five manufacturer apps: [MYCOM](/en/tools/mycom-compressor-selection/), [BITZER](/en/tools/bitzer-compressor-selection/), [GEA](/en/tools/gea-compressor-selection/), [Panasonic](/en/tools/panasonic-compressor-selection/), [Copeland](/en/tools/copeland-compressor-selection/). They work the same way: choose the refrigerant, condensing temperature and evaporating temperature, then look up by model or by cooling capacity. Each app also has a Handbook tab summarising the manufacturer's operating and maintenance documents; the MYCOM app also has an Oil charge screen.

## Heat rejection, evaporator, flake ice and heat exchange equipment

- Evaporative condensers and cooling towers: [WXR](/en/tools/wxr-equipment/) (plus falling-film chillers), [Heng An](/en/tools/heng-an-equipment/), [OceanBlue](/en/tools/oceanblue-equipment/), [EVAPCO](/en/tools/evapco-equipment/), [BAC](/en/tools/bac-equipment/), [Liang Chi](/en/tools/liang-chi-equipment/).
- Flake ice machines, silos, ice conveying and weighing: [Snowkey](/en/tools/snowkey-equipment/) (including evaporative condensers), [GENEGLACE](/en/tools/geneglace-equipment/).
- Plate heat exchangers: [Thermowave](/en/tools/thermowave-equipment/).

All of them prepare quotation requests the same way; see [Preparing an equipment quotation request](/en/articles/equipment-quotation-request-form/).

## Handbook

The [Refrigeration handbook](/en/tools/refrigeration-handbook/) collects knowledge valid for every manufacturer: heat rejection and condenser size, causes of high condensing pressure, condenser water and blowdown, low-charge NH₃ systems, plate heat exchangers around the compressor. Manufacturer-specific content is on the Handbook tab of each manufacturer's app.

## Installing on a phone

1. Open the tool's link in Chrome (Android) or Safari (iPhone).
2. Choose **Add to Home screen** or **Install app** from the browser menu.
3. Open the tool from the new icon. From then on no connection is needed.

When a new version is released, close the app completely and reopen it to get the update. Data are stored per browser on each device; export a backup file before clearing browser data or changing devices.

## Limits to keep in mind

The tools help with preliminary calculations and quick comparison of options. They **do not replace a reviewed design**. Before using results on a real project, check the input data, coefficients and applicable standards. Each tool states its calculation basis inside the tool; equipment data are taken from catalogues, and final data must follow the manufacturer's confirmation.

The complete, up-to-date list is on the [Tools](/en/tools/) page.
