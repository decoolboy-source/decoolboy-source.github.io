---
title: Freezing time and how to choose freezing equipment
description: Plank's equation shows how freezing time depends on product thickness, surface heat transfer coefficient and cooling medium temperature, and why each type of product suits a particular type of freezer.
loai: ky-thuat
ngayDang: 2026-12-10
vi: thoi-gian-cap-dong-chon-thiet-bi
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), Chapter 20: Cooling and Freezing Times of Foods (Plank's equation and modified methods)"
  - "ASHRAE Handbook – Refrigeration (2022), Industrial Food-Freezing Systems chapter"
  - "CAC/RCP 8-1976 (Codex Alimentarius) – Code of Practice for the Processing and Handling of Quick Frozen Foods"
---

Fast freezing is not only a matter of throughput. The Codex code of practice for quick frozen foods considers freezing complete only when the **product core reaches −18 °C**, and the faster the product passes through the zone of maximum ice crystallisation, the smaller the ice crystals and the less drip loss on thawing. Choosing the right equipment requires understanding what freezing time depends on.

## Plank's equation

Chapter 20 of the ASHRAE Refrigeration Handbook presents Plank's equation, the simplest estimate of freezing time:

t = (ρ·L / (T_f − T_m)) · (P·a/h + R·a²/k)

- ρ: product density; L: latent heat of fusion of the product.
- T_f: initial freezing temperature; T_m: cooling medium temperature (air, plates).
- a: thickness (slab) or diameter (cylinder, sphere); h: surface heat transfer coefficient; k: thermal conductivity of the frozen product.
- P and R are shape factors: infinite slab P = 1/2, R = 1/8; infinite cylinder P = 1/4, R = 1/16; sphere P = 1/6, R = 1/24.

Plank covers only the phase change and ignores precooling and subcooling, so it gives shorter times than reality. ASHRAE also presents modified methods that give closer results. Even so, the equation is enough to show the trends clearly.

## Three lessons

**Thickness matters most.** The surface term is proportional to a and the conduction term to a². A product twice as thick takes from 2 times (when surface heat transfer is the bottleneck) to 4 times (when internal conduction is the bottleneck) as long. This is why IQF freezes loose products piece by piece, while thick blocks need contact freezers or a long freezing time.

**The surface coefficient h is what the equipment controls.** Still air gives a low h; high-velocity air, direct contact with metal plates or immersion in a liquid give a much higher h. For thin products the P·a/h term dominates, so raising h (stronger airflow, better contact) shortens the time noticeably. For thick products the a²/k term dominates and raising h further has little effect.

**A lower medium temperature helps but has a price.** Time is inversely proportional to (T_f − T_m). For a product that starts freezing at −1 °C, lowering the medium from −30 °C to −40 °C raises the difference from 29 K to 39 K and cuts the time by about 26 %. In exchange, an evaporating temperature about 10 K lower reduces compressor efficiency considerably and often means moving to a two-stage system (see [Single-stage with economizer or two-stage](/en/articles/nh3-single-stage-economizer-or-two-stage/)).

## Choosing the equipment type for the product

| Equipment | Heat transfer | Suits |
|---|---|---|
| IQF mesh belt, steel belt, spiral, fluidised bed | High-velocity air over loose product; steel belts add contact on the underside | Shrimp, fish fillets, small pieces, cut fruit and vegetables; products that must stay free-flowing |
| Contact (plate) freezer | Refrigerated plates pressing both faces of trays or blocks | Blocks and flat trays of uniform thickness |
| Air blast freezer, freezing tunnel | Cold air through trolleys or racks, in batches | Cartoned goods, mixed sizes, irregular output |

A few points when selecting:

- **The output stated in a catalogue is tied to a specific product, thickness and inlet temperature.** A different product or thickness gives a different output; enquiries must state the product, size, inlet temperature and required core temperature.
- **A blast freezer is not a storage room.** The coolers and fans of a holding store are designed for a small, steady load; putting unfrozen goods into a holding store freezes them slowly and warms the goods already there (see [What makes up a cold room refrigeration load](/en/articles/cold-room-load-components/)).
- **Glazing and re-freezing** after IQF add load to the refrigeration system: the glaze water must be frozen again before packing.

## From freezing time to refrigeration load

Freezing time gives the number of batches per hour or the belt length; the freezer's refrigeration load equals the heat removed from the product per hour plus fan load, envelope transmission and defrost. The product load is calculated with the same formula as for cold stores, with food properties from Chapter 19 of ASHRAE. Freezer loads are usually large and concentrated, so the refrigeration system for the freezing area is designed for its own evaporating temperature level, lower than the holding stores.
