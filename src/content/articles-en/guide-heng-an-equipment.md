---
title: User guide – Heng An equipment
description: How to select evaporative condensers by heat rejection, condensing temperature and wet bulb, and cooling towers by water flow, in the Heng An app, read the correction factor and prepare a quotation request.
loai: huong-dan
congCu: thiet-bi-heng-an
ngayDang: 2026-12-10
vi: huong-dan-thiet-bi-heng-an
---

[Heng An equipment](/HENGANselect/) helps you select Heng An evaporative condensers and closed-circuit cooling towers for the design conditions and then prepare a quotation request.

The data cover ZHX (combined flow) and ZNX (counterflow) evaporative condensers and BHX and BNX closed-circuit cooling towers. Each line has two catalogue tables: **international market** and **China market**. Heng An quotations sent to Vietnam usually use the international table, so choose the right table before looking up.

The pump water flow in the catalogue is given **per pump** (number of pumps times flow per pump); air flow is given per fan.

## Layout

Two tabs: **Lookup** (choose a product line, enter conditions, view model data) and **Report** (list of selected equipment, export the request). On a phone both tabs sit in the bottom bar.

## Selecting an evaporative condenser

1. On the **Lookup** tab, choose the product line.
2. Enter the design **Required heat rejection (kW)**, **Condensing temperature (°C)** and **Air inlet wet bulb temp (°C)**. Heat rejection is the sum of the cooling capacity, the compressor power and the oil-cooling heat rejected through the condenser; the heat-rejection calculator in the [Refrigeration handbook](/en/tools/refrigeration-handbook/) gives it quickly.
3. Click **Calculate & select model**. If the catalogue has a correction factor table, the app interpolates the **correction factor** for the condensing – wet bulb pair, converts the load to a **corrected load** and selects a model whose nominal heat rejection covers it. If the catalogue has no correction table, the app says so and selects directly on heat rejection.
4. If the temperature pair lies outside the correction table, the app reports that it cannot interpolate; check the inputs. If no single model is large enough, several units must be combined.

Why the wet bulb correction is needed is explained in [Selecting evaporative condensers by heat rejection and wet bulb temperature](/en/articles/evaporative-condenser-selection/).

## Selecting a cooling tower

Choose the tower line and enter the **Required water flow (m³/h)**; the app proposes a model whose nominal flow covers it. The nominal flow in the catalogue is tied to a set of water inlet – outlet temperatures and a wet bulb temperature; for different project conditions, ask the manufacturer for a correction.

## Preparing a quotation request

1. On the selected model's data page, enter the quantity and click **Add to quote report**. You can record the design conditions used to select the model (capacity, condensing temperature, wet bulb, flow) and any accessories or options required.
2. **Report** tab: fill in the project details, notes and preparer, then **Print / Save PDF**, export Word or CSV. The document opens inside the app with a **Back to app** button.
3. Use **Export data / Import data** on the Report tab to back up or move to another device.

The common steps are in [Preparing an equipment quotation request](/en/articles/equipment-quotation-request-form/).

## Note

Data are taken from the manufacturer's catalogue and are for preliminary selection and enquiries only. Final data (heat rejection, spray water flow, fan and pump power, noise, operating weight) must follow the manufacturer's or distributor's confirmation.
