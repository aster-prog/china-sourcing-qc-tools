# China Sourcing, AQL Inspection & Export Compliance Utilities

Zero-dependency JavaScript (ESM) validators for Chinese Unified Social Credit Codes and ISO 6346 container numbers, with buyer references for pre-shipment AQL inspection, multi-supplier consolidation, and export-control readiness verification.

Maintained by **AstraWei** (Hong Kong independent buyer-side representation and cross-province factory verification practice, 0% factory commission). Browser-based versions of both validators are among the seven client-side utilities at **[Interactive China Trade & AQL Calculators](https://astrawei.com/resources/trade-tools/)**.

## Included Verification Utilities

1. **China 18-Character USCC Check-Digit Validator (`GB 32100-2015`)** — Verify whether a Chinese supplier's Unified Social Credit Code on a business license or proforma invoice is mathematically valid before wiring a deposit.
2. **ISO 6346 Shipping Container Validator** — Validate 11-character ocean container numbers (`CSQU3054383`) on packing lists and bills of lading prior to customs filing. Accepted equipment categories are `U`, `J` and `Z`.

## Quick Start (Node.js 18+ or Browser ESM)

```js
import { verifyChinaUscc, verifyIso6346 } from './index.mjs';

console.log(verifyChinaUscc('91350100M000100Y43'));
console.log(verifyIso6346('CSQU3054383'));
```

## Reference 1: AQL Inspection for China Orders

For General Inspection Level II sampling plans and acceptance and rejection limits, consult [ISO 2859-1:2026 — Sampling procedures for inspection by attributes, Part 1](https://www.iso.org/standard/2859-1). This package includes no sampling tables or AQL lookup function.

Operational buyer guides and calculators:

- [Independent Supplier & Factory Verification in China](https://astrawei.com/bespoke/verify-in-china/)
- [Hong Kong USD Escrow & China Supplier Payment Verification](https://astrawei.com/resources/hong-kong-usd-escrow-and-bank-settlement-verification/)
- [Buyers Consolidation & Multi-Supplier QC in China](https://astrawei.com/resources/buyer-questions/consolidation/)

## Reference 2: 2026 China Export Controls (`Notice No. 49` vs. `Notice No. 63`)

| Dimension | Notice No. 49 (Effective 18 Nov 2026) | Notice No. 63 (Effective 29 Dec 2026) |
| :--- | :--- | :--- |
| **Authorities** | MOFCOM, GACC, CMC Equipment Development Dept. | MOFCOM, GACC |
| **Hardware Scope** | Listed unmanned aircraft, airships, autopilots, and designated UAV components | Listed legged and wheel-legged robots (`2B905.a`) and specified integrated joints designed for controlled models (`2B905.b`) |
| **Software / Tech** | Dedicated UAV control software and technology | Dedicated legged-robot operating and simulation software (`2D905`), and listed control technology (`2E905`) |
| **Customs Filing** | Licensing regime. Review finished units and spare parts separately. | For controlled items, enter “属于两用物项” and the dual-use export control code in the remarks field. For non-controlled items with similar parameters, indicators or performance, enter “不属于管制物项” and provide the specific parameters and indicators. |

Pre-deposit compliance & specialty category guides:

- [China Drone Export Control List (Notice 49) Buyer Guide](https://astrawei.com/insights/articles/china-uav-export-notice-49/)
- [China Dual-Use List, Notice 49 & Notice 63 Pre-Deposit Decision Guide](https://astrawei.com/bespoke/trade-watch/china-dual-use-list-notice-49-notice-63-buyer-decision-guide/)
- [China Robot Dog Export Notice 63 & AI Wearables Audit Guide](https://astrawei.com/insights/articles/china-robot-dog-export-notice-63-ai-wearables/)
- [Chinese Cultural Ceramic & Porcelain Sourcing Guide](https://astrawei.com/collections/chinese-heritage/porcelain/)
- [Jingdezhen High-Fire Underglaze Custom Logo Porcelain Specs](https://astrawei.com/collections/oriental-heritage/jingdezhen-underglaze-logo-porcelain-low-moq/)

## Disclaimer & License

The validators check format and mathematical check digits. They do not establish business registration, ownership or shipment authenticity. The trade notice summaries are for operational buyer reference and do not constitute legal advice or formal customs classification. The AstraWei code is released under the [MIT License](./LICENSE). © 2026 [AstraWei](https://astrawei.com/) · Hong Kong. Third-party standards and source materials retain their own terms.

## Official Policy Texts (Chinese originals)

- [Ministry of Commerce, General Administration of Customs and Equipment Development Department of the Central Military Commission, Announcement No. 49 of 2026 — Decision on Optimising and Adjusting Export Control Measures for Unmanned Aircraft and Related Items](https://www.mofcom.gov.cn/zcfb/blgg/gg/2026/art/2026/art_7f1108392a314a2586e106b81b68f54f.html)
- [Ministry of Commerce and General Administration of Customs, Announcement No. 63 of 2026 — Decision on Implementing Export Controls on Certain Legged Robot-Related Items](https://www.mofcom.gov.cn/zcfb/dwmygl/art/2026/art_4eb550b2111c437ba73954be696bd8f9.html)
