---
title: Why refrigerant properties should come from saturation tables
description: Approximate formulas for pressure, density and latent heat can be off by tens of percent. The Thermodynamic properties lookup app has switched to saturation tables generated with CoolProp.
loai: ky-thuat
ngayDang: 2026-11-27
ngayCapNhat: 2026-12-10
vi: tinh-chat-moi-chat-tu-bang-bao-hoa
canCu:
  - "ASHRAE Handbook – Fundamentals (2021), Chapter 30: Thermophysical Properties of Refrigerants"
  - "Bell I.H., Wronski J., Quoilin S., Lemort V. (2014). Pure and Pseudo-pure Fluid Thermophysical Property Evaluation and the Open-Source Thermophysical Property Library CoolProp. Ind. Eng. Chem. Res. 53(6), 2498–2508"
  - "NIST REFPROP – Reference Fluid Thermodynamic and Transport Properties Database (used for comparison)"
---

Looking up saturation temperature, latent heat or density is the first step of almost every refrigeration calculation: refrigerant flow, pipe size, pressure drop. An error at this step carries through every step after it.

## Where approximate formulas go wrong

Many tools use generalised correlations: Lee–Kesler for saturation pressure, Rackett for liquid density, Watson for latent heat. Their advantage is that they need only a few critical constants. Their drawback is large errors away from the reference point, especially for CO2 and for blends.

Example, CO2 at −30 °C:

- The generalised correlation gives a latent heat of about 163 kJ/kg.
- The reference equation of state (CoolProp, matching NIST REFPROP) gives 303.5 kJ/kg.

An error of nearly half. Using 163 to calculate the flow gives a refrigerant flow almost twice the real one, and oversized pipes and vessels with it.

## What the Thermodynamic properties lookup app does now

Since the end of November 2026, the [Thermodynamic properties lookup](/en/tools/thermodynamic-properties/) works as follows:

- **Saturation tables pre-generated with CoolProp 6.6** for 16 refrigerants (NH3, CO2, R22, R32, R134a, R404A, R407C, R410A, R449A, R507A, R290, R600a, R1234yf, R1234ze(E), R23, R508B) in 2 K steps, embedded in the app so they work offline.
- **Between two table rows:** linear interpolation for properties, interpolation on the logarithm of pressure for saturation pressure.
- **Outside the table range** the app falls back to the approximate formulas, and the result shows a clear warning.

A quick comparison with NIST: NH3 at −10 °C gives a pressure of 2.91 bar, liquid density 652 kg/m³ and latent heat 1,296 kJ/kg, all within 0.5 %.

## When specialised software is still needed

The saturation table gives saturated states only. Superheated vapour, subcooled liquid or a full cycle still need software with a complete equation of state or the equipment manufacturer's software.
