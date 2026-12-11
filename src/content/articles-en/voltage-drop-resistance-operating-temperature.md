---
title: Voltage drop must use conductor resistance at operating temperature
description: The resistance of a copper conductor at 90 °C is about 27 % higher than at 20 °C. Ignoring this understates the voltage drop and leads to cables chosen right at the limit.
loai: ky-thuat
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: sut-ap-dien-tro-nhiet-do-lam-viec
canCu:
  - "IEC 60364-5-52:2009+A1:2011, Annex G – Voltage drop in consumers' installations (equivalent TCVN 7447-5-52:2010)"
  - "IEC 60228:2023 – Conductors of insulated cables (resistance at 20 °C)"
  - "IEC 60287-1-1:2023 – Electric cables – Calculation of the current rating (temperature coefficient of resistance)"
---

Conductor resistance tables in catalogues are usually given at 20 °C. When a cable carries close to its rated current, the conductor heats up to the permitted operating temperature of its insulation: about 70 °C for PVC and 90 °C for XLPE. Resistance rises with temperature, so the actual voltage drop is larger than the figure calculated at 20 °C.

## How much the resistance rises

For copper the temperature coefficient of resistance is about 0.00393 /K (aluminium about 0.00403 /K):

| Insulation | Operating temperature | Resistance compared with 20 °C |
|---|---|---|
| PVC | 70 °C | about +20 % |
| XLPE | 90 °C | about +27 % |

Annex G of IEC 60364-5-52 states that the resistance used for voltage drop is the resistance at operating temperature.

## Voltage drop limits

Also according to Annex G, for installations supplied from a public low-voltage network:

- **Lighting circuits:** no more than 3 %.
- **Other uses (power):** no more than 5 %.

Applying 5 % to lighting circuits as well uses the wrong limit.

## In the Thermodynamic properties lookup app

The Cable voltage drop tool (Electrical group) of the [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/) has two extra options: insulation type (PVC/XLPE) to take the resistance at operating temperature, and load type (lighting/power) to compare against the right limit. The "resistivity at 20 °C" column in Settings is unchanged; the app converts it.
