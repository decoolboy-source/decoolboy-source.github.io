---
title: User guide – MYCOM compressor selection
description: Select MYCOM (Mayekawa) screw compressors by refrigerant, condensing and evaporating temperature, read the result, use the Handbook and Oil charge tabs, then prepare a quotation request in PDF, Word or CSV.
loai: huong-dan
congCu: chon-may-nen-mycom
ngayDang: 2026-12-10
vi: huong-dan-chon-may-nen-mycom
---

[MYCOM compressor selection](/MYCOMselect/) helps you select MYCOM (Mayekawa) screw compressors for given operating conditions and then prepare a quotation request. The data cover 10 single-stage and two-stage screw compressor series (N160VLD … N250VSD, 2016LSC, 2520LSC) for NH₃ (R717). The app has a Vietnamese – English interface, can be installed on a phone and works offline.

## Layout

The tabs sit in the top bar (desktop) or bottom bar (phone): **Lookup**, **Oil charge**, **Handbook**, **Report**. The ⋯ menu holds the language switch, light/dark theme and links to the other tools.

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

## Oil charge

- The result card has an **Oil charge** field: the oil quantity for one unit in two configurations, without and with economizer. Enter the number of units and the field shows the total.
- The **Oil charge** tab (top or bottom bar): choose the model, economizer configuration, number of units and a loss allowance in percent to get the total litres to order; it also has a table of all 24 models with the MCN… order code and the selection series code.

See also [Looking up MYCOM compressor oil charge during selection](/en/articles/mycom-compressor-oil-charging/).

## Handbook

The **Handbook** tab (open it directly with `/MYCOMselect/index.html#so-tay`) summarises the manufacturer's maintenance documents, filtered by Screw / Reciprocating / General, and can be searched without Vietnamese diacritics:

- Screw model designation; screw and reciprocating operating limits; start and stop conditions.
- Lubricating oil (change intervals, oil analysis), filters, coupling alignment, belts.
- Daily operating checks with causes of abnormal readings; a periodic maintenance table up to 48 months.
- **Maintenance interval calculator:** enter the running hours to see the last interval passed, the next one and the hours remaining for each task.
- Screw compressor commissioning checklist (ticks are saved on the device); the MyPro Touch controller.

## Backup and moving to another device

The Report tab has **Export data** and **Import data** (a `.json` file containing the selected equipment and project details). A file from this app cannot be imported into another manufacturer's app.

## Note

Data are taken from the manufacturer's catalogue and are for preliminary selection and enquiries only. Check against the original catalogue or the manufacturer's selection software, and take final data from the manufacturer's or distributor's confirmation.
