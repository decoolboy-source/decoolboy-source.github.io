---
title: User guide – Pressure vessel calculator
description: Enter the dimensions, material and design conditions of a vertical or horizontal vessel, read the required thickness, volume by liquid level, weight and plate to order, then print an A4 report.
loai: huong-dan
congCu: tinh-ben-binh-ap-luc
ngayDang: 2026-12-10
vi: huong-dan-tinh-ben-binh-ap-luc
---

The [Pressure vessel calculator](/VESSELcalc/) makes a preliminary calculation of a cylindrical vessel with two heads: shell and head thickness to TCVN 8366:2010 or ASME VIII Div.1, volume by liquid level, weight and materials. It suits high-pressure receivers, liquid separators, intercoolers, water tanks and compressed-air receivers.

## Input

The input panel is divided into numbered sections. Enter in turn:

1. **Vertical or horizontal vessel** and head type: 2:1 ellipsoidal, torispherical (F&D), hemispherical or flat.
2. **Dimensions:** inside or outside diameter, overall length or shell length (T–T). The diameter field suggests a series of common diameters.
3. **Design code:** TCVN 8366 or ASME VIII-1.
4. **Material and design conditions:** steel grade, design pressure and temperature, weld joint efficiency.
5. **Thickness allowances:** corrosion, plate minus tolerance, thinning during head forming; liquid level and liquid density if the hydrostatic head is to be included.

The results update as soon as any input changes. The browser remembers the last input.

## Five result tabs

| Tab | Content |
|---|---|
| Overview | Scaled sketch of the vessel, main dimensions and warnings |
| Strength | Allowable stress, required shell and head thickness, commercial plate chosen, allowable pressure for the chosen plate, the formulas with values substituted, hydrostatic test check |
| Volume & liquid level | Drag the slider on the sketch to see the volume at a liquid level, find the level for a % of volume, calibration table exportable to CSV |
| Weight & materials | Empty, operating and full-of-water weight; number of shell plates, head blanks, painting and insulation area |
| Report | A4 page to print or save as PDF |

On a phone the result tab bar is a single row; swipe sideways to change tabs.

## Reading the warnings

The app warns when the design temperature is low (material impact toughness must be considered), when the dimension ratios are outside the range of the formulas, and when the vessel falls under mandatory safety inspection. When a warning appears, do not use the result as a final calculation.

## Saving and opening files

The **Save** and **Open** buttons in the top bar export and import a `.json` file containing all the inputs. Save one file per vessel, named after the equipment tag.

## Scope

The tool does **not** cover openings and reinforcement, external pressure or vacuum, supports, wind or seismic loads. Vessels with large nozzles or working under vacuum need an additional check in Station 3 of the [NH₃ central refrigeration design](/en/tools/nh3-central-refrigeration-design/) tool or in specialised software. Fabrication documents must still follow a reviewed design and the inspection regulations for pressure equipment.
