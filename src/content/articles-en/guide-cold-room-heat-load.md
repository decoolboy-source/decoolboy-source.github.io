---
title: User guide – Cold room heat load
description: The steps for calculating the refrigeration load of one store, from creating a project and entering geometry, insulation, product, doors and evaporators to reading the result, exporting a PDF – Excel report and passing the figures to NH₃ system design.
loai: huong-dan
congCu: tai-nhiet-kho-lanh
ngayDang: 2026-12-10
vi: huong-dan-tai-nhiet-kho-lanh
---

[Cold room heat load](/CSHLCaculator/) calculates the required refrigeration capacity of each store or cold room, component by component: transmission through the envelope, product, air infiltration through doors, internal loads (people, lighting, forklifts), evaporator fans and defrost. What each component means is explained in [What makes up a cold room refrigeration load](/en/articles/cold-room-load-components/).

## App layout

Four main tabs, in the top bar on a desktop and the bottom bar on a phone:

| Tab | Used for |
|---|---|
| Projects | Create, open and rename projects; each project holds several calculated stores/rooms |
| Calculation | Enter the data for one store and see the result update immediately |
| Database | View and edit the lists of products, insulation materials, climate data, door types and forklifts |
| Report | View, print, save as PDF or export to Excel |

The ⋯ menu at the top holds Settings (data backup, applicable standards), Quick help, About, the Vietnamese – English language switch and the light/dark theme.

## Calculating one store

1. **Create a project** on the Projects tab and give the job a name (a code name is fine; the client's name is not needed).
2. On the Calculation tab, enter the **Project information** and **Store type**. Choose a template (low hand-stacked store, high-bay pallet racking, automated AS/RS store, cold corridor) and the app fills in suggested height, capacity, evaporators, forklifts and doors. Every suggested value can be edited.
3. **Location and climate:** choose the province; outdoor temperature and humidity are taken from QCVN 02:2022/BXD.
4. **Shape and dimensions:** choose rectangular, 6-sided L-shape or 8-sided U-shape, then enter the dimensions shown on the sketch.
5. **Room temperature and humidity.**
6. **Insulation:** choose the material and thickness for walls, ceiling and floor from the database.
7. **Product:** choose the product type, inlet – outlet temperatures, daily intake mass and packaging type. Storage capacity and turnover are calculated automatically; you can switch to manual entry.
8. **Doors and vents:** add each door from the list, with the number of openings per day.
9. **Internal loads:** number of people, lighting, forklifts and operating hours.
10. **Evaporators:** fan power, defrost method and defrost time.
11. **Operation:** compressor running hours per day and the safety factors required by the project.

The result updates as soon as any field changes; there is no Calculate button to press.

## Reading the result

- **Required capacity** is the figure used to select evaporators and compressors. The breakdown table below shows the share of each component, so you can see at once what is worth optimising (for example frequent door openings or a thin envelope).
- **PASS/FAIL diagnostics** check common input errors: empty mandatory fields, operating hours over 24, humidity outside 0–100 %, unusual load per volume. While anything shows FAIL, review the inputs before using the result.
- The **Storage capacity and turnover** section helps check that the store can hold the goods required by the operating plan.

## Passing data to NH₃ central system design

At the end of the Calculation tab is the **Station transfer data** section: enter the required evaporating temperature, the evaporator tube volume (from the manufacturer's datasheet, used to estimate the NH₃ charge) and the total evaporator power. The **Export → RefrigDesignNH3** button sends the store's load to Station 1 of the [NH₃ central refrigeration design](/en/tools/nh3-central-refrigeration-design/) tool.

## Report and backup

- The Report tab shows the report inside the app with a **Print / Save PDF** button, Excel export and a **Back to app** button. The report includes the applicable standards.
- Data are stored only on the device in use. Use ⋯ → **Settings → Backup & restore data** to export a `.json` file regularly, especially before changing phones or clearing browser data. When restoring, the app asks whether to **Merge** with the existing data or **Replace** it entirely.

## Notes

- The product list states the source of its data; when the project's product differs from the list, edit it directly on the Database tab instead of borrowing a similar product.
- Some coefficients in the database are reference values from common practice, not official data for every case; the app says so in the standards section of Settings.
