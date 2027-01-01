[Profile](../README.md)　/　[Projects](../PROJECTS.md)

# Battery capacity loss under repeated charging pulses

> **Regenerative Braking · EVolve** · Sep–Dec 2025

**Alpha Project · EVolve** · I reviewed regenerative braking technologies and analyzed potential battery stress factors.

[View the research poster](#poster)

## Simulating regenerative braking

We investigated how the magnitude and frequency of charging pulses during discharge relate to capacity loss. We brought Samsung SDI INR21700-50E cells from 100% to 50% state of charge, then applied pulses during discharge from 50% to 20%. Each cycle ended with a recharge to 50%. The baseline rate was 0.5C. We ran 30 cycles and measured discharge capacity every ten cycles.

## Capacity by pulse condition

| Pulse | Count and spacing | Cycle 10 (Ah) | Cycle 20 (Ah) | Cycle 30 (Ah) | Loss, cycles 10–30 |
|---|---|---:|---:|---:|---:|
| None | Control | 4.8900 | 4.8887 | 4.8789 | 11.1 mAh |
| 1C for 5 s | 45 at 58 s | 4.8870 | 4.8788 | 4.8729 | **14.1 mAh** |
| 2C for 10 s | 45 at 58 s | 4.8846 | 4.8811 | 4.8726 | 12.0 mAh |
| 2C for 10 s | 30 at 82 s | 4.8805 | 4.8709 | 4.8741 | 6.4 mAh |

At 2C for 10 seconds, the 45-pulse group lost **5.6 mAh more** than the 30-pulse group. At 45 pulses, the 1C group lost 2.1 mAh more than the 2C group. Our team proposed tracking braking frequency alongside peak charging current in the battery management system.

## Limits of the comparison

Changing pulse count also changed cumulative charge. The 30-pulse group showed a small recovery at cycle 30. Isolating frequency would require matching total charge, recording actual current and repeating the experiment across multiple cells.

<a name="poster"></a>
## EVolve research poster

[![Test design and capacity results](../assets/alpha.png)](../assets/alpha.png)

---

[Projects](../PROJECTS.md)　·　[Next — NCM Cathodes · SBRC](../projects/ncm-dsc.md)
