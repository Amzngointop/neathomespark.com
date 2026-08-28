import { NextRequest, NextResponse } from 'next/server'

const amazonLinks = [
  'https://www.amazon.com/Shark-Navigator-Professional-Anti-Allergy-NV360/dp/B00JH98GR4?th=1&linkCode=ll2&tag=neathomespark-20&linkId=c274537c5a9327abae06a43eb5894054&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/BISSELL-Featherweight-Lightweight-Bagless-2033M/dp/B081HQFJWZ?th=1&linkCode=ll2&tag=neathomespark-20&linkId=f153ac2fd4a7803b31bdd549ff39ad29&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Shark-Navigator-Lift-Away-Professional-NV356E/dp/B005KMDV9A?th=1&linkCode=ll2&tag=neathomespark-20&linkId=c82c1259ed8cdb51a846ad624b3f3b7a&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Shark-HV322-Headlights-Lightweight-Attachments/dp/B00NGVF4II?th=1&linkCode=ll2&tag=neathomespark-20&linkId=07bf873278dd27163498a76f234dc09e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/KARDV-Cordless-Cleaners-Anti-Tangle-Lightweight/dp/B0F2B29SPC?&linkCode=ll2&tag=neathomespark-20&linkId=3f330d87f9cefcaf1c15350eae779181&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/EUREKA-PowerSpeed-Bagless-Upright-Cleaner/dp/B091SWWH59?th=1&linkCode=ll2&tag=neathomespark-20&linkId=4e7136c882df7bd5ae9dfbf6e7cdd19f&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Cordless-Rechargeable-Self-Standing-Wireless-Cleaners/dp/B0F62WKVQC?th=1&linkCode=ll2&tag=neathomespark-20&linkId=cfa750735e7e6cc44deadcfc88e23bda&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Cedar-EasyWring-Microfiber-Bucket-Cleaning/dp/B00WSWGVZQ?th=1&linkCode=ll2&tag=neathomespark-20&linkId=07e9515fb105f518c1cde20308c5af8f&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-PowerMop-Multi-Surface-Cleaning-Batteries/dp/B0C1DWC251?th=1&linkCode=ll2&tag=neathomespark-20&linkId=2ac6633e861e9d5ed1d3d2a87837cbac&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Cedar-EasyWring-RinseClean-Microfiber-Cleaning/dp/B08ZB59MZX?th=1&linkCode=ll2&tag=neathomespark-20&linkId=8b66e8f393475baa16c5969213891760&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/JOYMOOP-Bucket-Cleaning-Hardwood-Microfiber/dp/B0CFDRFJF1?th=1&linkCode=ll2&tag=neathomespark-20&linkId=4b1068254973f4d068f05846ab82d08a&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Cedar-Cleaning-Washable-Microfiber-Baseboards/dp/B0DWCNSYKK?th=1&linkCode=ll2&tag=neathomespark-20&linkId=1d4db15c3ff719a97213f4ab75a2c277&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/BISSELL-CrossWave-Cleaner-Wet-Dry-3888A/dp/B0C9V48DDZ?th=1&linkCode=ll2&tag=neathomespark-20&linkId=0814cee7464a0bc896408c65405cf8ae&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-Dusters-Heavy-Refills-Count/dp/B076DDVRPG?th=1&linkCode=ll2&tag=neathomespark-20&linkId=05bca69827be343e0df3528375172578&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-Dusters-Extender-Handle-Starter/dp/B07DBCDCTX?th=1&linkCode=ll2&tag=neathomespark-20&linkId=c4a443fe0d375fe9b913a68d4db21f6e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/MR-SIGA-Microfiber-Washable-Household-Cleaning/dp/B07YW8SCZ9?th=1&linkCode=ll2&tag=neathomespark-20&linkId=6039f07dc70f18f23bc94103a9fbcd64&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Microfiber-Duster-Extendable-Stainless-Extension/dp/B0B6G147W6?th=1&linkCode=ll2&tag=neathomespark-20&linkId=6dad4ff7707a3cee893464bbabfdd656&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Microfiber-Cleaning-Cloth-Performance-Washes/dp/B08BRJHJF9?th=1&linkCode=ll2&tag=neathomespark-20&linkId=00f1afde1369fb073436947dbcd06f1d&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Microfiber-Cleaning-Towels-Assorted-Yellow/dp/B098D79MQB?th=1&linkCode=ll2&tag=neathomespark-20&linkId=83d444cc9e43b5a03d46169af4b2f0df&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Amazon-Basics-Microfiber-Absorbent-Non-Abrasive/dp/B009FUF6DM?th=1&linkCode=ll2&tag=neathomespark-20&linkId=0483d0e712b7cb8fb8c655da7b0b42aa&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/MR-SIGA-Microfiber-Cleaning-Cloth-Pack/dp/B07HRCDDL1?th=1&linkCode=ll2&tag=neathomespark-20&linkId=d7f2a547754704036dbbd279e4af9e80&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/AIDEA-Microfiber-Cleaning-Premium-Absorbent/dp/B07ZF9GTCJ?th=1&linkCode=ll2&tag=neathomespark-20&linkId=d7baf57ab6271ec872dd4fec3f63c09e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Heavy-Duty-Bristle-Scrubber-Cleaning-Bathroom/dp/B0C6XTNXL8?th=1&linkCode=ll2&tag=neathomespark-20&linkId=dbe3dce89c3d01d439d3358d2a8896ba&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/SetSail-Heavy-Duty-Cleaning-Bristles-Bathroom/dp/B09V57X5WM?th=1&linkCode=ll2&tag=neathomespark-20&linkId=21cdd5b80755099477e13102bea8d5e7&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Scrubber-Cleaning-Extended-Attachment-Revolver/dp/B07G7XG6BV?th=1&linkCode=ll2&tag=neathomespark-20&linkId=eacfee1144ec5a57cb7febaaec411207&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/SetSail-Bristles-Scrubber-Scraper-Cleaning/dp/B09V58RJ21?th=1&linkCode=ll2&tag=neathomespark-20&linkId=e9810e7bff00cbedbcddb98a815173c5&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Holikme-Cleaning-Set%EF%BC%8CScrub-Scouring-Surface%EF%BC%88Green%EF%BC%89/dp/B088NFBS3B?th=1&linkCode=ll2&tag=neathomespark-20&linkId=3cedc2fba942324cf76cb622d810ebf1&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Betanull-Bristle-Crevice-Cleaning-Clening/dp/B0CKFGNR71?&linkCode=ll2&tag=neathomespark-20&linkId=5ba74b8002148acdf7044cc926494f0b&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Amazer-Comfort-Flexible-Bristles-Bathroom/dp/B07FCH67ZQ?th=1&linkCode=ll2&tag=neathomespark-20&linkId=f8c3b2f0ce9e1336657b870db5f243af&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/ukeetap-Expandable-Silverware-Organizer-Adjustable/dp/B0F2TB2MMP?&linkCode=ll2&tag=neathomespark-20&linkId=851393e8a9edfaa04f5c5da28c8a2ca9&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Stackable-Organizer-Vtopmart-Organizers%EF%BC%8CClear-Organization/dp/B09ZKYQMVD?th=1&linkCode=ll2&tag=neathomespark-20&linkId=c268f2523745a37f740e239f426b13cf&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/WOWBOX-Plastic-Organizer-Organizers-Bathroom/dp/B0B1M6ML2J?th=1&linkCode=ll2&tag=neathomespark-20&linkId=a62dd0636e834abbd8cd7879e425c9d0&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Vtopmart-Stackable-Organizers-Undersink-organization/dp/B0BZCTXKPZ?th=1&linkCode=ll2&tag=neathomespark-20&linkId=25623dcccdb761eee63227c50d704370&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Expandable-Organizer-Adjustable-Silverware-Pipishell/dp/B07SRV3SN8?th=1&linkCode=ll2&tag=neathomespark-20&linkId=a3e3d708875dea9003152a433875000f&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Organizer-Organizers-Accessories-Dustproof-Stationary/dp/B0BY8V2VMS?th=1&linkCode=ll2&tag=neathomespark-20&linkId=462db0f9fb35f731b790b24bbfc010c7&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Akro-Mils-10144-20-Inch-16-Inch-Hardware/dp/B003P2UOCO?th=1&linkCode=ll2&tag=neathomespark-20&linkId=557812a909e580a9d019d767ed4a6246&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Lifewit-Collapsible-Freestanding-Waterproof-Extended/dp/B0B7JGC67R?th=1&linkCode=ll2&tag=neathomespark-20&linkId=335a196fd1bc94cbe424c40d0731f0bc&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/HomeHacks-Waterproof-Freestanding-Collapsible-Family-Gradient/dp/B09KT67BL1?th=1&linkCode=ll2&tag=neathomespark-20&linkId=1dabce4f875f10b4fc824e508b91a2ab&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/efluky-Laundry-Handles-Collapsible-Clothes/dp/B0CKKM82DW?th=1&linkCode=ll2&tag=neathomespark-20&linkId=4ff41c50e0b09063523273e4d6e6a719&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/JMvicyroam-Laundry-Blankets-Decorative-Bathroom/dp/B0DSPFY4N6?th=1&linkCode=ll2&tag=neathomespark-20&linkId=a5b915570dd7285b68309a3eea7a5ac1&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/SAMMART-Collapsible-Plastic-Laundry-Basket/dp/B0882ZPRF7?th=1&linkCode=ll2&tag=neathomespark-20&linkId=5004e6d109322046a8023869ff41bdd2&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Rubbermaid-Hugger-Laundry-Basket-Standard/dp/B000YHNQFU?th=1&linkCode=ll2&tag=neathomespark-20&linkId=960a71d6d8aa16dcc0677585e82e688b&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/SONGMICS-Synthetic-Foldable-Removable-ULCB165N01/dp/B0BP7KDDYL?th=1&linkCode=ll2&tag=neathomespark-20&linkId=da52b3a45fc05aac926d3081c2aad10d&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Goodpick-Laundry-Collapsible-Removable-Rolling/dp/B0CGRDFT2X?th=1&linkCode=ll2&tag=neathomespark-20&linkId=41c4a6b4f97dcaba785876977ea4d669&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/SNSLXH-Stackable-Multifunctional-Space-Saving-White/dp/B0CGJJJC4M?th=1&linkCode=ll2&tag=neathomespark-20&linkId=f6b9062a0e4d2f944cc98fc7d10d8c1c&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/caktraie-Organizers-Stackable-Container-Cupboard/dp/B0CL9NHS27?th=1&linkCode=ll2&tag=neathomespark-20&linkId=63a994a8ddb348beae68c5a7fe02c595&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/YOUDENOVA-Hanging-Organizer-6-Shelf-Storage/dp/B07SYPLVTG?th=1&linkCode=ll2&tag=neathomespark-20&linkId=e9ff7d2a73577354b0e34255c6db6e1d&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/BOOMIBOO-Hanging-Closet-Organizer-Shelves/dp/B0DHMJSDXM?th=1&linkCode=ll2&tag=neathomespark-20&linkId=c961d8134851466c38258d70e6f1cbb0&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/homsorout-Trapezoid-Organizing-Foldable-Organizers/dp/B0BR7MSWN2?th=1&linkCode=ll2&tag=neathomespark-20&linkId=f6437dbf645c6d5f5737b1230d92d1f2&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/HBlife-Dividers-Shelves-Cabinets-Organization/dp/B093C7BZV5?th=1&linkCode=ll2&tag=neathomespark-20&linkId=d34c5153b7ecba4fe141552f8a4eaa94&language=en_US&ref_=as_li_ss_tl',
]

const amazonLinks2 = [
  'https://www.amazon.com/Oreck-Commercial-Upright-Cleaner-XL2100RHS/dp/B001NDNV18?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=bed1ef081b93f991ed6fad1184770409&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Shark-Ultra-Light-Cleaning-Steering-HV301/dp/B00DFBDALC?ie=UTF8&s=psc&ASIN=B00DFBDALC&th=1&linkCode=ll2&tag=neathomespark2-20&linkId=f12ef1af18f1780de04552bdd421c6f0&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Shark-Navigator-ZU503AMZ-Lift-Away-Self-Cleaning/dp/B08TT4YHG1?ie=UTF8&s=psc&ASIN=B08TT4YHG1&th=1&linkCode=ll2&tag=neathomespark2-20&linkId=c18c55df8e7f5554ad7c09af81b1e98c&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Cedar-Dusting-Disposable-Improved-Extendable/dp/B0DRDNGFWK?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=204d8cf3256219050aa05f14f4637201&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-Dusters-Extendable-Handle-Starter/dp/B001TQ6IHS?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=c96bdf1e7f00bc0dd483496fc4a7302f&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Rubbermaid%C2%AE-Brilliance%C2%AE-Containers-Container-Dishwasher/dp/B07X5YFC8J?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=460bda2a862b66530af01405b8a96961&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/KitchenAid-KNS896BXGRA-Full-Size-Light/dp/B078JXFBDP?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=ac4fea0371f1f25b204a12115359fc09&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Tiawudi-Plastic-Multi-Use-Organizer-Containers/dp/B0BMFKGVXD?&linkCode=ll2&tag=neathomespark2-20&linkId=acae25a9547c148539c1a92d9fd29726&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Under-Sink-Organizer-Organizers-Organization/dp/B0CHNL1JYB?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=e11d29167d7b17c20b0f1758045b38e5&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Kitsure-Space-Saving-Kitchen-Counter-Stainless/dp/B0B4K1XH8Y?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=90dfb416d409703938791616b395ff48&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/STERILITE-12228003-Wheeled-Hamper-Handles/dp/B001GQVS2Q?&linkCode=ll2&tag=neathomespark2-20&linkId=1e7d972f85a627e46609280575e22364&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/ROMOON-Laundry-Hamper-Sorter-Cart/dp/B0BRTRJGTD?th=1&linkCode=ll2&tag=neathomespark2-20&linkId=a1c46c626d3e65dfdc787ec0fab4db77&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
]

const amazonLinks3 = [
  'https://www.amazon.com/Shark-AZ2002-PowerFins-Lift-Away-Self-Cleaning/dp/B089TQB1RB?ie=UTF8&s=psc&ASIN=B089TQB1RB&th=1&linkCode=ll2&tag=neathomespark3-20&linkId=8d4f8ba59e5b53a171007f998c26c2c2&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/BLACK-DECKER-Dustbuster-Cordless-CHV1410L/dp/B006LXOJC0?th=1&linkCode=ll2&tag=neathomespark3-20&linkId=8ec23c97bc555f6cbb65741a3648ece5&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Bissell-Featherweight-Lightweight-Bagless-2033/dp/B06ZY7BTWM?th=1&linkCode=ll2&tag=neathomespark3-20&linkId=a53bbef4420476f62940166fe8484c84&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Cordless-Easy-Empty-Upholstery-Included-2390A/dp/B07CB6RBSP?&linkCode=ll2&tag=neathomespark3-20&linkId=617634562002c0f1215c484a1f7a98bd&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Shark-Lightweight-Rechargeable-Removable-IX141/dp/B07S652B12?ie=UTF8&s=psc&ASIN=B07S652B12&th=1&linkCode=ll2&tag=neathomespark3-20&linkId=2f40546b107dab0ab819755a79c197c6&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Black-Decker-HNVC220BCZ01-Hand-Vacuum/dp/B07KFYF8GQ?th=1&linkCode=ll2&tag=neathomespark3-20&linkId=e1c32bf91757be2ee7fb973d3de05e16&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Gxzsk-Handheld-Cordless-Rechargeable-Multi-Nozzles/dp/B0DCZ6P4QD?th=1&linkCode=ll2&tag=neathomespark3-20&linkId=ad1dd23e399cad9533b4d5a1dd02ec2e&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Shark-CH701-Handheld-PetExtract-HyperVelocity/dp/B0C7YS4MW4?ie=UTF8&s=psc&ASIN=B0C7YS4MW4&th=1&linkCode=ll2&tag=neathomespark3-20&linkId=02d1e513a6b57f545d4a28f714c2757d&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/BLACK-DECKER-BDH2000L-20-Volt-Cordless/dp/B008R3F0J8?&linkCode=ll2&tag=neathomespark3-20&linkId=b621814b62c05140f5b746f81bcfa07a&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/BLACK-DECKER-dustbuster-AdvancedClean-HHVK515JP07/dp/B07R89PJY6?&linkCode=ll2&tag=neathomespark3-20&linkId=cf27ac061a7d84398622303c9151cda4&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/HOMEST-Travel-Laundry-Clothes-Organizer/dp/B07LCH3XN7?th=1&linkCode=ll2&tag=neathomespark3-20&linkId=a426e3fe90c4058c852165e8326eddb3&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Dalykate-Backpack-Drawstring-Laundromat-Apartment-Khaki/dp/B07QLK56D4?th=1&linkCode=ll2&tag=neathomespark3-20&linkId=6fa4859230a77c323e7d75a10047fefe&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
]


const amazonLinks4 = [
  'https://www.amazon.com/Simple-Houseware-Double-Laundry-Removable/dp/B07NPW5RF5?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=99468711e89145fde445ebc9941aa1a2&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Commercial-Mesh-Laundry-Bag-Drawstring/dp/B07QLND3YV?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=61b1373c1c107fbc28d875b777b97b27&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Nylon-Laundry-Bag-Drawstring-Washable/dp/B07CHYYQMY?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=30a23df9e27b272e8cee96c4215ad08f&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Ontel-Battery-Organizer-Storage-Tester/dp/B089F9YDFC?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=52d2eb242c6be6c582aca4270ead20b4&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Akro-Mils-10126-Plastic-Storage-Hardware/dp/B003P0XRH0?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=e86b0905cf36d495b4714d8428945927&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Bucket-Boss-10030-Bucketeer-BTO/dp/B00GK4TOWK?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=d43f233ed299b26e80978e9fd9b7f1c6&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-Refills-Mopping-Cleaning-Purpose/dp/B00HZ6WFZA?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=eac1c7a8fd6559207afd52c12b51e1ac&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Scotch-Brite-Non-Scratch-Scrub-Sponge-6-Sponges/dp/B0043P0IAK?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=32083cdfa6dac70430a2932ab93a205a&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-PowerMop-Multi-Surface-Mopping-Cleaning/dp/B0D3FM8XPY?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=b6c51aad54cad59b59e4b011a5addcf4&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-Sweeper-Starter-Cleaning-Products/dp/B07YQDH1N1?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=8aeba43687d453f82f25f135f51a2acd&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-Hardwood-Refills-Mopping-Cleaning/dp/B001F0RBT2?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=36b075b915b2a305269ff9bceaecd4d4&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Scotch-Brite-Non-Scratch-Sponge-Without-Scratching/dp/B0043P0GRA?th=1&linkCode=ll2&tag=neathomespark4-20&linkId=6162a35b0a1f3b2b3b1baff8f9e15ff0&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Swiffer-Dusters-Refills-Packaging-vary/dp/B0014D3OBO?&linkCode=ll2&tag=neathomespark4-20&linkId=0c316fd063971a35facc823e7a937d76&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
]

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  const cookieName = 'neon'
  const cookieName2 = 'light'
  const cookieName3 = 'spark'
  const cookieName4 = 'stark'
    if (url.pathname === '/') {
    const redirectFlag = request.cookies.get(cookieName);
    if (redirectFlag?.value) {
      const randomUrl = amazonLinks[Math.floor(Math.random() * amazonLinks.length)];
      const targetUrl = randomUrl 
   

      const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">

    <script>
        window.location.replace("${targetUrl}");
    </script>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
    </style>
</head>
<body>
</body>
</html>`;

      const response = new NextResponse(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Referrer-Policy': 'no-referrer-when-downgrade',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      });

      response.cookies.set(cookieName, '', {
        path: '/',
        maxAge: 0,
      });

      return response;
    }
    const redirectFlag2 = request.cookies.get(cookieName2);
    if (redirectFlag2?.value) {
      const randomUrl = amazonLinks2[Math.floor(Math.random() * amazonLinks2.length)];
      const targetUrl = randomUrl 
   

      const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">

    <script>
        window.location.replace("${targetUrl}");
    </script>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
    </style>
</head>
<body>
</body>
</html>`;

      const response = new NextResponse(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Referrer-Policy': 'no-referrer-when-downgrade',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      });

      response.cookies.set(cookieName2, '', {
        path: '/',
        maxAge: 0,
      });

      return response;
    }
    const redirectFlag3 = request.cookies.get(cookieName3);
    if (redirectFlag3?.value) {
      const randomUrl = amazonLinks3[Math.floor(Math.random() * amazonLinks3.length)];
      const targetUrl = randomUrl 
   

      const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">

    <script>
        window.location.replace("${targetUrl}");
    </script>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
    </style>
</head>
<body>
</body>
</html>`;

      const response = new NextResponse(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Referrer-Policy': 'no-referrer-when-downgrade',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      });

      response.cookies.set(cookieName3, '', {
        path: '/',
        maxAge: 0,
      });

      return response;
    }
        const redirectFlag4 = request.cookies.get(cookieName4);
    if (redirectFlag4?.value) {
      const randomUrl = amazonLinks4[Math.floor(Math.random() * amazonLinks4.length)];
      const targetUrl = randomUrl 
   

      const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">

    <script>
        window.location.replace("${targetUrl}");
    </script>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
    </style>
</head>
<body>
</body>
</html>`;

      const response = new NextResponse(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Referrer-Policy': 'no-referrer-when-downgrade',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      });

      response.cookies.set(cookieName4, '', {
        path: '/',
        maxAge: 0,
      });

      return response;
    }
  }

  return NextResponse.next()
}


export const config = {
  matcher: ['/'],
}

