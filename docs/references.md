# References

> Every source below was opened and checked against the statement it supports on **2026-09-28**, by the AI assistant at the author's request, with a summary given to the author; sources were re-checked on **2026-09-29** after two reviews by Claude in separate conversations (R10 attribution and R32 title corrected; R12 DOI and the official publication of R18 added; a proposed Android startup-time benchmark could not be confirmed and was not added). R35–R40 and the SC 1.4.1 use of R3 were opened and checked on **2026-10-29**, and R41, R42 and the scoring and grade statements of R5 on **2026-10-30**, by the AI assistant, for the delivery 2 design work; an NN/g article on error messages was considered but not added, because the accessible text did not contain the statements needed (heuristic 9 of R35 is cited instead).
>
> **How to verify a citation:** open the link, search the page (Ctrl+F) for the keyword given in the "Where to look" column, and confirm the statement matches.

## Usability and HCI

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R1 | Nielsen, J. (2012). *Usability 101: Introduction to Usability.* Nielsen Norman Group. https://www.nngroup.com/articles/usability-101-introduction-to-usability/ (accessed 2026-09-28) | The five usability quality components (learnability, efficiency, memorability, errors, satisfaction) used to organize the NFRs. | "five quality components" |
| R2 | ISO 9241-11:2018. *Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts.* https://www.iso.org/standard/63500.html — definition as reproduced by NIST CSRC Glossary: https://csrc.nist.gov/glossary/term/usability | Definition of usability as effectiveness, efficiency and satisfaction for specified users, goals and context of use. | "specified users" (NIST page) |
| R3 | W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*, Success Criterion 1.4.3 Contrast (Minimum), Level AA. https://www.w3.org/TR/WCAG22/ | Minimum contrast of 4.5:1 for normal text and 3:1 for large text (NFR-10). SC 1.4.1 Use of Color (Level A): color is not the only visual means of conveying information (design guidelines; checked in https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). | "1.4.3", "1.4.1" |
| R4 | Android Developers. *Make apps more accessible.* https://developer.android.com/guide/topics/ui/accessibility/apps | Recommended touch target of at least 48 dp × 48 dp (NFR-09). | "48dp" |
| R5 | Sauro, J. *Measuring Usability with the System Usability Scale (SUS).* MeasuringU. https://measuringu.com/sus/ | Average SUS score of 68, based on 500 evaluations and more than 5,000 users (NFR-08). Scoring: odd items minus 1, 5 minus even items, sum × 2.5; a score above 80.3 is an A, the top 10% of scores (usability test levels; checked 2026-10-30). | "68", "80.3" |

## User modeling and Lean UX

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R6 | Laubheimer, P. (2020). *3 Persona Types: Lightweight, Qualitative, and Statistical.* Nielsen Norman Group. https://www.nngroup.com/articles/persona-types/ | Proto-personas are based on the team's existing knowledge and assumptions, not new research; they suit Lean UX but risk being inaccurate, so they should lead to research. | "Proto Personas" |
| R7 | Seiden, J. (n.d.). *Proto-Personas: How to Create User Alignments in Under an Hour.* Sense & Respond. https://www.senseandrespond.co/blog/proto-personas | Proto-personas must be treated as hypotheses and their most critical assumptions tested with users. | "hypotheses" |
| R8 | Gothelf, J., & Seiden, J. (2021). *Lean UX* (3rd ed.), ch. 10 "Hypotheses". O'Reilly Media. https://www.oreilly.com/library/view/lean-ux-3rd/9781098116293/ch10.html | Turning assumptions into testable statements that start with "We believe…" (format adapted in `hypotheses.md`). The book requires a subscription; the same practice of writing assumptions as hypotheses is summarized publicly in R7. | "We believe" |
| R9 | Bland, D. J. (2020). *How Assumptions Mapping Can Focus Your Teams on Running Experiments That Matter.* Strategyzer. https://www.strategyzer.com/library/how-assumptions-mapping-can-focus-your-teams-on-running-experiments-that-matter | Prioritizing assumptions by importance and evidence; test the important, low-evidence ones first (assumption map in `hypotheses.md` §4). | "top right" |
| R10 | Pruitt, J., & Adlin, T. (2006). *The Persona Lifecycle*, ch. "Persona Conception and Gestation". Morgan Kaufmann — excerpt reporting Cooper's classification, via ScienceDirect Topics, *Primary Persona*: https://www.sciencedirect.com/topics/computer-science/primary-persona | Each primary persona requires its own interface; secondary personas use the product less often or use an interface as a peripheral aspect of their job (Cooper's classification, as reported by Pruitt & Adlin). | "secondary personas" |

## Requirements and architecture

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R11 | Agile Business Consortium. *What is MoSCoW Prioritization?* https://www.agilebusiness.org/resource/what-is-moscow-prioritization/ | Must / Should / Could / Won't have this time categories used to prioritize FRs. | "Must Have" |
| R12 | Kleppmann, M., Wiggins, A., van Hardenberg, P., & McGranaghan, M. (2019). *Local-first software: You own your data, in spite of the cloud.* Onward! 2019, ACM. https://doi.org/10.1145/3359591.3359737 — also published as an essay: https://www.inkandswitch.com/essay/local-first/ | Keeping the primary copy of data on the device so it can be used offline and synchronized later (offline-first approach, challenge 1). | "offline" |

## Hardware and platform

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R13 | Zebra Technologies. *Keyboard Wedge Interface* (SM72 integration guide). https://docs.zebra.com/us/en/scanners/general/sm72-ig/keyboard-wedge-interface.html | Scanners in keyboard-wedge mode send barcode data as keystrokes, as if typed (challenge 3, NFR-23). | "keystrokes" |
| R14 | MDN Web Docs. *Web Bluetooth API.* https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API | Web Bluetooth is experimental and not Baseline (limited browser support) (challenge 3, NFR-24). | "Experimental" |
| R15 | Chrome for Developers. *Communicating with Bluetooth devices over JavaScript.* https://developer.chrome.com/docs/capabilities/bluetooth | A subset of Web Bluetooth is available in Chrome for Android, ChromeOS, Mac and Windows; iOS is not listed (challenge 3). | "Chrome for Android" |

## Payments and data protection

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R16 | PCI Security Standards Council. *PCI Data Security Standard (PCI DSS).* https://www.pcisecuritystandards.org/standards/pci-dss/ | PCI DSS applies to entities that store, process or transmit cardholder data (challenge 4, NFR-21). | "store, process, or transmit" |
| R17 | Cámara de Diputados. *Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados* — published in the DOF on 2025-03-20; latest reform 2025-11-14. https://www.diputados.gob.mx/LeyesBiblio/ref/lgpdppso.htm | Current federal general law on personal data held by public-sector entities (challenge 4, NFR-22). | Publication and reform dates |
| R18 | Gobierno del Estado de Yucatán (2025). *Decreto 100/2025* — issues the *Ley de Protección de Datos Personales en Posesión de Sujetos Obligados del Estado de Yucatán*, published 2025-08-28; abrogates the 2017 state law. Official publication: https://www.yucatan.gob.mx/docs/regulaciones/0bonbi69.pdf — compiled copy: https://www.pjyucatan.gob.mx/files/digestum/marcoLegal/02/2025/DIGESTUM02414.pdf | Current state law; it covers constitutional autonomous bodies among the obligated subjects (Art. 1). | "organismos constitucionales autónomos" |
| R19 | Universidad Autónoma de Yucatán. *Aviso integral de privacidad — cámaras de vigilancia.* https://uady.mx/assets/AvisoPrivacidadCamarasSeguridad.pdf | UADY issues its privacy notices under the general law for obligated subjects, i.e. it treats itself as a public-sector data controller. | "Sujetos Obligados" |

## Social relevance data

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R20 | INEGI (2026). *Encuesta Nacional sobre Disponibilidad y Uso de Tecnologías de la Información en los Hogares (ENDUTIH) 2025 — Reporte de resultados 19/26.* https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/endutih/ENDUTIH_25_RR.pdf | In 2025, 86.1% of the population aged 6+ used the internet (p. 3), and 97.0% of cell phone users used a smartphone (p. 16). | "86.1", "97.0" |
| R21 | INEGI (2025). *Estadísticas a propósito del Día de las Micro, Pequeñas y Medianas Empresas*, based on Censos Económicos 2024 (resultados oportunos). https://www.inegi.org.mx/contenidos/saladeprensa/aproposito/2025/EAP_MIPYMES_25.pdf | Only 22.3% of micro establishments used computers and 23.5% used the internet (p. 3). | "22.3", "23.5" |

## Commercial POS comparison

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R22 | Loyverse Help Center. *Offline Use of Loyverse POS.* https://help.loyverse.com/help/offline-work-of-pos | Sales and shifts work offline; refunds, stock levels, card terminal payments and email receipts do not; offline receipts sync later with the Back Office, which is separate from the POS app. | "Unsynced" |
| R23 | Loyverse Help Center. *How to Create and Manage Multiple Stores under One Account.* https://help.loyverse.com/help/how-create-and-manage-multiple | Price, stock and low-stock alerts can be set per store. | "per store" |
| R24 | Loyverse. *Pricing.* https://loyverse.com/pricing (accessed 2026-09-28) | Core POS is free, including multi-store management; paid add-ons per store (Unlimited Sales History, Employee Management, Advanced Inventory). | "Advanced Inventory" |
| R25 | Loyverse Help Center. *Configuring Payment Types in Loyverse POS.* https://help.loyverse.com/help/configuring-payment-types-loyverse | Custom named payment types that appear in reports. | "custom name" |
| R26 | Shopify Help Center. *Using Shopify POS offline.* https://help.shopify.com/en/manual/sell-in-person/shopify-pos/selling-offline | Cash and manual payments work offline; card payments need the offline payments feature; syncing with the admin needs internet. | "offline" |
| R27 | Shopify Help Center. *Managing payment methods for Shopify POS.* https://help.shopify.com/en/manual/sell-in-person/getting-started/setup-payment-method/enable-payments | Custom payment methods for payments not processed by Shopify, used for tracking. | "custom payment" |
| R28 | Clip. *Clip Total 3 — Punto de venta móvil con inventario.* https://shop.clip.mx/products/clip-total (accessed 2026-09-28) | Dedicated terminal with inventory control and built-in thermal printer; no multi-branch management mentioned. | "inventario" |
| R29 | Square Support Center. *Accept payment cards with Square — international availability.* https://squareup.com/help/us/en/article/4956-international-availability | Card acceptance available in eight countries; Mexico is not among them. | "currently available" |

## Research methods

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R30 | Flaherty, K. (2020). *Contextual Inquiry: Inspire Design by Observing and Interviewing Users in Their Context.* Nielsen Norman Group. https://www.nngroup.com/articles/contextual-inquiry/ | Observing and interviewing users while they do their work in their own environment (V-01). | "master" |
| R31 | Nielsen, J. (2000). *Why You Only Need to Test with 5 Users.* Nielsen Norman Group. https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ | Small usability tests of about 5 users, repeated iteratively; separate smaller groups when user types differ (V-07). | "5 users" |
| R32 | Krause, R., & Pernice, K. (2024). *Affinity Diagramming for Collaboratively Sorting UX Findings and Design Ideas.* Nielsen Norman Group. https://www.nngroup.com/articles/affinity-diagram/ | Clustering research observations into themes to analyze findings. | "clusters" |
| R33 | Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. *Qualitative Research in Psychology, 3*(2), 77–101. https://doi.org/10.1191/1478088706qp063oa | Thematic analysis of qualitative data. | Bibliographic record |
| R34 | ISO 9241-210:2019. *Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems.* https://www.iso.org/standard/77520.html — activities as described in the public preview: https://cdn.standards.iteh.ai/samples/77520/8cac787a9e1549e1a7ffa0171dfa33e0/ISO-9241-210-2019.pdf | The four iterative human-centred design activities used as the project's development process (README §3). | "context of use" |

## Scope notes

- **Commercial POS comparison:** Shopify POS was reviewed only for offline sales and payment methods; its multi-store features and cost were not reviewed (see [project definition §3.2](01-definition/project-definition.md#32-comparison-with-existing-solutions)).
- **Yucatán-specific ENDUTIH figures:** out of scope for delivery 1; the argument uses national figures (see [project definition §2.1](01-definition/project-definition.md#21-digital-inclusion-of-people-with-low-technology-skills)).

## Requirements writing (delivery 2)

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R41 | NASA. (n.d.). *Appendix C: How to Write a Good Requirement.* https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/ (accessed 2026-10-30) | Requirements use *shall*, express one thought per statement (one subject and one predicate), can be tested, demonstrated, inspected or analyzed, and avoid unverifiable terms such as *easy*, *adequate*, *user-friendly*, *usable*, *fast*, *quickly*, and ambiguous ones such as *etc.* and *and/or* (requirements change log, writing rules). | "user-friendly" |

## Usability testing (delivery 2)

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R42 | Sevilla-Gonzalez, M. del R., Moreno Loaeza, L., Lazaro-Carrera, L. S., Bourguet Ramirez, B., Vázquez Rodríguez, A., Peralta-Pedrero, M. L., & Almeda-Valdes, P. (2020). Spanish Version of the System Usability Scale for the Assessment of Electronic Tools: Development and Validation. *JMIR Human Factors, 7*(4), e21161. https://doi.org/10.2196/21161 — open access: https://pmc.ncbi.nlm.nih.gov/articles/PMC7773510 (accessed 2026-10-30) | Spanish version of the SUS, developed and validated with participants in Mexico City (Cronbach's α = .812); the questionnaire is in its Multimedia Appendix 2 (usability test, NFR-08). | "Cronbach" |

## Interface and interaction design (delivery 2)

| ID | Reference | Supports | Where to look |
|---|---|---|---|
| R35 | Nielsen, J. (1994, last reviewed 2024-01-30). *10 Usability Heuristics for User Interface Design.* Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/ (accessed 2026-10-29) | The ten heuristics used in the design guidelines: visibility of system status (1), match with the real world — "speak the users' language" (2), user control and freedom — a clearly marked "emergency exit" (3), error prevention (5), recognition rather than recall (6); error messages "in plain language (no error codes), precisely indicate the problem, and constructively suggest a solution" (9). | "Visibility of System Status", "plain language" |
| R36 | Nielsen, J. (2006). *Progressive Disclosure.* Nielsen Norman Group. https://www.nngroup.com/articles/progressive-disclosure/ (accessed 2026-10-29) | Show only the most important options first; specialized options appear only when the user asks for them (payment-specific fields appear after choosing the method). | "Initially, show users only a few" |
| R37 | Harley, A. (2014). *Icon Usability.* Nielsen Norman Group. https://www.nngroup.com/articles/icon-usability/ (accessed 2026-10-29) | "A text label must be present alongside an icon"; labels visible at all times (NFR-02, navigation bar). | "text label must be present" |
| R38 | Hoober, S. (2013). *How Do Users Really Hold Mobile Devices?* UXmatters. https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php (accessed 2026-10-29) | In 1,333 observations (780 touching the screen), 49% of users held the phone with one hand, 36% cradled it and 15% used two hands; supports placing primary actions within reach of one thumb (NFR-11). The observations were not made in this project's context. | "49%" |
| R39 | Pernice, K. (2016). *UX Prototypes: Low Fidelity vs. High Fidelity.* Nielsen Norman Group. https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/ (accessed 2026-10-29) | Low-fidelity prototypes take less time to prepare, are easy to change, put less pressure on users and make clear that the work is unfinished; they include only a stand-in for product images. | "Low-fidelity prototypes put less pressure" |
| R40 | Biddle, R., Noble, J., & Tempero, E. (2017). *Patterns for Usage Centred Design.* Paper of the PLoP 2017 conference (Pattern Languages of Programs), Hillside. https://hillside.net/plop/2017/papers/proceedings/papers/25-biddle.pdf (accessed 2026-10-29) | Essential use cases (usage-centred design): technology-free dialogues in two columns, user intention and system responsibility; their abstract steps permit several concrete implementations (format of the key interactions). | "user intention" |


## Existing points of sale (delivery 3)

Used in the [analysis of existing points of sale](02-research/results/market-analysis.md) (T-31). Checked on **2026-11-27** by the AI assistant at the author's request. The column **Checked against** says how: *page* means the page itself was opened and the statement found in it; *extract* means only the search engine's extract of the page was read, so the page must still be opened (T-31, before the analysis is final); *secondary* means the source is not the vendor.

| ID | Reference | Supports | Checked against | Where to look |
|---|---|---|---|---|
| R43 | Loyverse. *Pricing.* https://loyverse.com/en-us/pricing (accessed 2026-11-27) | Free core: point of sale, sales analytics (last 31 days), essential inventory, loyalty program, multi-store management. Paid add-ons per store: Employee management "$25/month" or "$250/year", Advanced inventory the same; Unlimited sales history is shown as "$7/month" in one place and "$5/mo" in the FAQ. "Prices exclude taxes." No per-employee or per-device charges. | Page | "Employee management", "per store" |
| R44 | Loyverse Help Center. *Shift Management in Loyverse POS.* https://help.loyverse.com/help/shift-management-loyverse-pos | Shifts record opening cash, pay-ins, pay-outs, cash sales and refunds; expected against actual cash at closing. | Extract | "Expected cash amount" |
| R45 | Loyverse. *Features.* https://loyverse.com/features (accessed 2026-11-27) | Multi-store management, payment methods, discounts on the receipt or items, refunds, item variants, cash management, offline mode, camera scanning, printed or electronic receipts; transfer orders listed under Inventory Management and access rights under Employee Management. Works on iPhone, iPad and Android. The page does not say which features are free. | Page | "Cash management", "Transfer orders" |
| R46 | Shopify. *Planes para vender en persona* (Mexico). https://www.shopify.com/mx/pos/precios (accessed 2026-11-27) | Basic "A partir de $399MXN/mes", Grow "$949MXN/mes"; POS Pro "+ MXN $1,590/mes por sucursal", billed annually; roles and permissions with POS Pro; returns at the store of purchase on the base plans. | Page | "POS Pro", "sucursal" |
| R47 | Shopify. *Funciones de Point of Sale.* https://www.shopify.com/es/pos/features and https://www.shopify.com/mx/pos/caracteristicas | Inventory per location and transfers between locations; product variants; discounts; cash drawer tracking; sales by staff and location; receipts by email or SMS; barcode scanning with the camera of an iOS device. | Extract | "sucursales", "cajón" |
| R48 | Shopify. *Staff roles and permissions.* https://www.shopify.com/retail/staff-roles-and-permissions | Permissions to apply discounts and issue refunds can be allowed, denied or require a manager's approval. | Extract | "Approval required" |
| R49 | PayClip, Inc. *Clip — Terminal de Pagos* (App Store Mexico listing). https://apps.apple.com/mx/app/clip/id771245360 | Digital catalog of up to a thousand products; fee "3.6% + IVA" per single payment. | Extract | "Catálogo digital", "3.6%" |
| R50 | The Logistics World. *Gestión de inventarios en PyME, nuevo Catálogo Clip.* https://thelogisticsworld.com/historico/gestion-de-inventarios-en-pyme-nuevo-catalogo-clip/ | Catálogo Clip: categories, more than a thousand items, inventory control, barcode scanning when selling. | Extract, secondary | "Catálogo Clip" |
| R51 | Odoo. *Punto de venta.* https://www.odoo.com/r/GiA | Point of sale with inventory, promotions and loyalty; "Gratis, por siempre, con usuarios ilimitados". | Extract | "usuarios ilimitados" |
| R52 | Odoo. *Software para tiendas de abarrotes.* https://www.odoo.com/es/industries/grocery-store | Point of sale with discounts, loyalty programs, several payment methods, "Con o sin conexión a internet". | Extract | "conexión a internet" |
| R53 | Odoo. *Precios.* https://odoo.com/es_MX/pricing | Plan "Una aplicación gratis": one app, unlimited users, Odoo Online. The page could not be opened (the site refused automated access); prices of the Standard plan not confirmed. | Extract | "Una aplicación gratis" |
| R54 | *(Superseded by R62 on 2026-12-01: the official prices differ.)* Meniu. *Alternativa gratuita a eleventa punto de venta.* https://meniuapp.com/en/blog/alternativa-gratuita-eleventa-punto-de-venta | eleventa plans MonoCaja "$1,299" and MultiCaja "$3,199" Mexican pesos; billing period not stated. | Extract, secondary (a competitor's blog) | "MonoCaja" |
| R55 | Capterra. *eleventa.* https://www.capterra.es/software/197855/eleventa and https://www.capterra.es/compare/197855/201314/eleventa/vs/sicar-punto-de-venta | Windows desktop; customer accounts, discounts, employee management, inventory, sales reports; credit management. | Extract, secondary | "Windows", "Cuentas de clientes" |
| R56 | Odoo. *Software para tiendas de electrónicos* (overview and features). https://www.odoo.com/es/industries/electronics-store and https://www.odoo.com/es/industries/electronics-store-features | Point of sale compatible with laptops and phones; product variants (sizes, colors); stock in every location with the Inventory integration. | Extract | "variantes", "celulares" |
| R57 | Forbes México. *Clip presenta Recargas Clip y Catálogo Clip.* https://forbes.com.mx/?p=610890 | Catálogo Clip lets businesses organize products and keep inventory updated at no additional cost. | Extract, secondary | "sin ningún costo adicional" |
| R58 | Clip Ayuda. *Conoce Pago con Efectivo.* https://ayuda.clip.mx/s/article/pago-con-efectivo | Cash is a payment method in the Clip app; the app calculates the change and the cash payment is recorded in the sales. | Extract | "Pago En Efectivo" |
| R59 | Clip Blog. *Registra tus cobros en efectivo con Clip.* https://blog.clip.mx/articulo/registra-tus-cobros-en-efectivo-con-clip | Cash sales are also applied to the Catálogo Clip inventory. | Extract | "Catálogo Clip" |
| R60 | Clip. *Catálogo Digital Clip.* https://www.clip.mx/soluciones/inventario-digital | The catalog is free and is created in the app under *Más → Inventario*. | Extract | "Crear catálogo" |
| R61 | Clip. *Clip Empresas.* https://www.clip.mx/clip-para-empresas and Clip Blog, *Clip para empresas*, https://blog.clip.mx/articulo/clip-empresas-una-solucion-pensada-para-ti | Up to a thousand users per account with different permission levels, and reports by branch; aimed at medium and large businesses. | Extract | "mil usuarios", "sucursales" |
| R62 | eleventa. *Comprar.* https://eleventa.com/comprar (accessed 2026-12-01) | MultiCaja "$ 3499 MXN" and MonoCaja "$ 1699 MXN", one-time payment, on computers; eleventa 6 "$ 149 MXN / mes" or "$1548" a year, 2 devices included, with inventory control and cashier and shift control. Stores, permissions and credit not mentioned. | Page | "Único Pago", "2 dispositivos" |
| R63 | eleventa. *Home page.* https://eleventa.com/ (accessed 2026-12-01) | 30-day free trial; eleventa 6 compatible with Mac, Windows, iOS and Android and works without internet up to 7 days; card payments through Mercado Pago. | Page | "30 días", "7 días" |
| R64 | Odoo. *Multi-employee management* (Point of Sale documentation, v16). https://www.odoo.com/documentation/16.0/applications/sales/point_of_sale/employee_login.html | Access to a specific point of sale can be limited to selected users, and the employee of each order is recorded. | Extract | "Multi Employees per Session" |
| R65 | Odoo. *Point of Sale* (documentation, v18). https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale.html | Opening cash control when a session starts and closing control when it ends. | Extract | "Opening Cash Control" |
| R66 | Odoo. *Punto de venta* (documentation, v14, Spanish). https://www.odoo.com/documentation/user/14.0/es/point_of_sale.html | Works in a browser, also briefly offline; stock moves recorded automatically; real-time statistics; data consolidated across all stores. | Extract | "todas las tiendas" |
| R67 | Odoo. *Customer account* (Point of Sale documentation). https://www.odoo.com/documentation/master/applications/sales/point_of_sale/payment_methods/customer_credit.html | Customers can buy on credit with their account and settle the debt later in the POS or by invoice; *Identify Customer* forces choosing a customer for that payment method. | Extract | "Identify Customer" |
| R68 | Clip. *Pin Pad de Clip.* https://www.clip.mx/clip-para-empresas/pin-pad | The Pin Pad connects to the business's point of sale through an API that sends transactions to be processed with Clip; removes manual amount capture and cash-up differences. | Extract | "API segura" |
| R69 | Clip Developers. *APIs de pago e integración presencial.* https://developer.clip.mx/docs/api-de-punto-de-venta | In-person integration of a point of sale through the API with the Pin Pad, Ultra, Total 3 and Stand 2 readers. | Extract | "Integración POS vía API" |
| R70 | Codfy. *Lector Clip en Punto de Venta* (Odoo app store). https://apps.odoo.com/apps/modules/19.0/c_pos_clip | Third-party Odoo module, for Community and Enterprise, compatible with Clip Total 3, Ultra, PinPad and Stand 2; listed at $20.02 for v18. | Extract, secondary (third party) | "Clip Total 3" |
| R71 | *Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados*, DOF 2025-03-20, articles 57 and 58. https://www.scjn.gob.mx/sites/default/files/marco_normativo/documeto/2025-04/Ley-General-de-Proteccion-Datos-Personales-en-Posesion-Sujetos-Obligados-DOF-20250320.pdf | The obligated subject may contract cloud services only if the provider guarantees data protection policies equivalent to the law's principles and duties; for services accepted through general contract terms, only those whose provider meets listed conditions. Same law as R17. | Extract | "Artículo 57", "Artículo 58" |
| R72 | Odoo Forum. *Is it possible to add custom fields to the POS app using Studio within Odoo Online?* https://www.odoo.com/forum/help-1/is-it-possible-to-add-custom-fields-to-the-pos-app-using-studio-within-odoo-online-266220 | Answer: Studio cannot customize the POS front-end; fields can be added to POS orders in the back end only. | Extract, secondary (forum answer, not official documentation) | "front-end" |
| R73 | Odoo Apps. *CCV POS payment integration*, FAQ. https://apps.odoo.com/apps/modules/19.0/cr_pos_ccv_payment | Custom module installations are restricted on Odoo Online; Odoo.sh or private cloud or local deployments are required. | Extract, secondary (third party) | "restricted on Odoo Online" |
| R74 | Cybrosys. *Odoo Community vs Enterprise.* https://www.cybrosys.com/odoo/compare-odoo-community-vs-enterprise/ and Odoo Forum, *What is exactly open source in Odoo ecosystem*, https://www.odoo.com/forum/help-1/what-is-exactly-opensource-in-odoo-ecosystem-227531 | Odoo Community is open source under LGPLv3 and free, self-hosted only, with community support; its point of sale module is open source. | Extract, secondary | "LGPLv3" |
| R75 | Loyverse Support. *FAQ about Subscriptions.* https://support.loyverse.com/en/articles/7975691-faq-about-subscriptions and Loyverse Help Center, *How to add an employee in Loyverse*, https://help.loyverse.com/help/employee-loyverses | The free version has only one user, the owner; with Employee management, employees can only log in to the POS of the stores assigned to them. | Extract | "only one user", "permitted stores" |
| R76 | Odoo. *Precios* (Mexico and Spain versions). https://odoo.com/es_MX/pricing and https://www.odoo.com/r/NkZ | Standard plan "US$ 31,10" (annual) or "US$ 38,90" (monthly) per user per month; Custom "US$ 61.00" or "US$ 76.20", plus taxes; discount valid 12 months. Read from search-engine extracts because the page refuses automated access (see R53). | Extract | "por usuario al mes" |
| R77 | Banco de México (@Banxico). *FIX determinado el 01/12/2026.* https://x.com/Banxico/status/2127825165186748768 | FIX exchange rate of 2026-12-01: MXN 19.6533 per US dollar. | Extract | "19.6533" |
