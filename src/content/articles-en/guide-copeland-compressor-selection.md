---
title: User guide – Copeland compressor selection
description: Select Copeland ZX condensing units by refrigerant, condensing and evaporating temperature, read the result, use the Handbook tab, then prepare a quotation request in PDF, Word or CSV.
loai: huong-dan
congCu: chon-may-nen-copeland
ngayDang: 2026-12-10
vi: huong-dan-chon-may-nen-copeland
---

[Copeland compressor selection](/COPELANDselect/) helps you select Copeland ZX condensing units for given operating conditions and then prepare a quotation request. The data cover 37 ZX / ZXLD models for R404A, R407F and R448A/R449A. The app has a Vietnamese – English interface, can be installed on a phone and works offline.

## Layout

The tabs sit in the top bar (desktop) or bottom bar (phone): **Lookup**, **Handbook**, **Report**. The ⋯ menu holds the language switch, light/dark theme and links to the other tools.

## Selecting by operating conditions

The **Lookup** tab follows a fixed order; each step opens only after the previous one is chosen:

1. **Refrigerant.**
2. **Condensing temperature.**
3. **Evaporating temperature.**
4. **Search by:** **Model** (you already know the model and want its data at the chosen conditions) or **Cooling capacity (kW)** (the app ranks the models closest to the capacity you enter for comparison; click a model for details).

The app looks up only the temperature levels listed in the catalogue and does **not interpolate**. If the design point lies between two levels, check both neighbouring levels, or use the manufacturer's selection software for exact figures.

## Reading the result

The result card shows cooling capacity, power input, heat rejected to the condenser (where the catalogue gives it) and the model's main data at the chosen conditions. Note the suction superheat and liquid subcooling the manufacturer used for the tables: a catalogue based on different conditions gives different capacities.

## Preparing a quotation request

1. Enter the quantity and click **Add to report**. You can add several models and several operating conditions; the number on the Report tab icon shows how many items the basket holds.
2. Go to the **Report** tab and fill in the project details and commercial terms (delivery, installation, warranty).
3. Export the request: **Print / Save PDF**, Word or CSV (opens in Excel). The document opens inside the app with a **Back to app** button.

The steps common to all equipment-selection apps are in [Preparing an equipment quotation request](/en/articles/equipment-quotation-request-form/). Units in the basket can also be used in the heat-rejection calculator of the [Refrigeration handbook](/en/tools/refrigeration-handbook/) to select a condenser.

## Handbook

The **Handbook** tab (open it directly with `/COPELANDselect/index.html#so-tay`) has 9 cards, filtered by ZX units / General: model and electrical code designation, ZX/ZXL capacity tables, the ZX Digital, ZX inverter and ZX microchannel versions, ZX features, a start-up checklist, how to measure superheat and subcooling, and other Copeland condensing unit ranges.

R407F, R448A and R449A are blends with temperature glide, so check whether the catalogue states the evaporating temperature as dew point or mean temperature; see [Refrigerant blends with temperature glide](/en/articles/zeotropic-refrigerant-glide/).

## Backup and moving to another device

The Report tab has **Export data** and **Import data** (a `.json` file containing the selected equipment and project details). A file from this app cannot be imported into another manufacturer's app.

## Note

Data are taken from the manufacturer's catalogue and are for preliminary selection and enquiries only. Check against the original catalogue or the manufacturer's selection software, and take final data from the manufacturer's or distributor's confirmation.
