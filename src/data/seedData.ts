import type { NewsItem, Product, SiteSection, SiteSectionKey } from '../types';

export const CURATED_IMAGES = [
  {
    label: 'Hero Manufacturing Workbench',
    url: '/src/assets/images/hero_luckybell_manufacturing_1797518747398.jpg',
  },
  {
    label: 'Aerogo Helmet 375 Raider',
    url: '/src/assets/images/product_aerogo_raider_1797518747252.jpg',
  },
  {
    label: 'Aerogo Helmet 370 M-Capture',
    url: '/src/assets/images/product_aerogo_mcapture_1797518748383.jpg',
  },
  {
    label: 'PU Squeeze & Activity Toys',
    url: '/src/assets/images/product_pu_squeeze_toys_1797518748788.jpg',
  },
  {
    label: 'Ergonomic Furniture PU Parts',
    url: '/src/assets/images/product_furniture_pu_parts_1797518748317.jpg',
  },
  {
    label: 'CNAS Chemical & Impact Lab',
    url: '/src/assets/images/facility_cnas_lab_1797518749776.jpg',
  },
  {
    label: 'Zhaoqing Injection & PU Molding Floor',
    url: '/src/assets/images/facility_zhaoqing_plant_1797528090512.jpg',
  },
  {
    label: 'Toy Assembly & Pad Printing Line',
    url: '/src/assets/images/facility_india_assembly_1797528090681.jpg',
  },
  {
    label: 'CNC Tooling & Foam Prototyping',
    url: '/src/assets/images/services_prototyping_tooling_1797528091352.jpg',
  },
  {
    label: 'Hong Kong Showroom Craftsmanship',
    url: '/src/assets/images/about_corporate_craftsmanship_1797528091388.jpg',
  },
];

export const DEFAULT_SITE_SECTIONS: Record<SiteSectionKey, SiteSection> = {
  hero: {
    sectionKey: 'hero',
    title: {
      en: 'Precision Polyurethane & Protective Gear Manufacturing',
      zhHK: '六十載精密聚氨酯與防護裝備製造工藝',
      zhCN: '六十载精密聚氨酯与防护装备制造工艺',
    },
    subtitle: {
      en: 'Over 60 years of specialized OEM, ODM, and OBM excellence across Hong Kong, Zhaoqing China, and Nashik India.',
      zhHK: '立足香港、生產基地設於中國肇慶及印度納西克，擁有逾六十年專業聚氨酯及軟膠 OEM／ODM／OBM 製造經驗。',
      zhCN: '立足香港、生产基地设于中国肇庆及印度纳西克，拥有逾六十年专业聚氨酯及软胶 OEM/ODM/OBM 制造经验。',
    },
    body: {
      en: 'From Aerogo action sports helmets and tactile squeeze toys to ergonomic furniture armrests and certified chemical testing.',
      zhHK: '從自主品牌 Aerogo 運動頭盔、感官減壓玩具、人體工學椅扶手配件到 CNAS 認證實驗室測試，提供一站式量產方案。',
      zhCN: '从自主品牌 Aerogo 运动头盔、感官解压玩具、人体工学椅扶手配件到 CNAS 认证实验室测试，提供一站式量产方案。',
    },
    highlights: {
      en: 'ISO 9001:2015 · RBA · SCAN · CNAS Accredited Lab · Japan SG & Australia SAI',
      zhHK: 'ISO 9001:2015 · RBA · SCAN · CNAS 認可實驗室 · 日本 SG 及澳洲 SAI 認證',
      zhCN: 'ISO 9001:2015 · RBA · SCAN · CNAS 认可实验室 · 日本 SG 及澳洲 SAI 认证',
    },
    meta: {
      heroImageUrl: '/src/assets/images/hero_luckybell_manufacturing_1797518747398.jpg',
      establishedYear: '1962',
    },
  },
  about: {
    sectionKey: 'about',
    title: {
      en: '60 Years of Manufacturing Experience at Your Service',
      zhHK: '逾六十年聚氨酯及軟膠製造經驗，值得信賴',
      zhCN: '逾六十年聚氨酯及软胶制造经验，值得信赖',
    },
    subtitle: {
      en: 'Specialized manufacturing group for polyurethane products, soft plastics, sports safety helmets, and composite materials.',
      zhHK: '專注於聚氨酯製品、軟膠玩具、運動安全頭盔及複合材料製品的跨國製造集團。',
      zhCN: '专注于聚氨酯制品、软胶玩具、运动安全头盔及复合材料制品的跨国制造集团。',
    },
    body: {
      en: 'Lucky Bell specializes in polyurethane products and soft plastics with over 60 years of manufacturing experience. Our plants, located in Zhaoqing, China and Nashik, India, have acquired ISO 9001, RBA, SCAN and Wal-Mart FCCA accreditation.\n\nWe produce a wide range of products including action sports safety helmets, squeeze toys, activity toys, consumer products, and furniture parts such as chair armrests, seat cushions, and computer accessories. In addition, our sister company Neo-Fiber Company Limited exclusively manufactures composite material products utilizing filament winding technology.\n\nIn 2016, we established our joint venture Satish Toy Manufacturing LLP in India, allowing customers to dual-source between China and India—developing models in China and scaling production flexibly across both countries. OEM orders are warmly welcomed; please send us your samples, drawings, and specifications.',
      zhHK: '鴻運塑膠廠有限公司（Lucky Bell）專注於聚氨酯（PU）製品及軟膠產品製造，擁有超過六十年豐富工業經驗。我們位於中國肇慶及印度納西克的生產基地均已取得 ISO 9001、RBA、SCAN 及 Wal-Mart FCCA 等多項國際認證。\n\n我們的產品涵蓋運動安全頭盔、擠壓減壓玩具、益智活動玩具、消費品以及辦公傢俱配件（如座椅扶手、坐墊及電腦周邊配件）。此外，姊妹公司 Neo-Fiber Company Limited 專注於纏繞成型複合材料製品。\n\n2016 年我們於印度成立合資企業 Satish Toy Manufacturing LLP，結合中國精湛的模具與工程研發優勢及印度具競爭力的生產資源，讓客戶靈活選擇在中國或印度進行雙線採購與量產。歡迎客戶提供樣品、圖紙及規格洽談 OEM／ODM 合作。',
      zhCN: '鸿运塑胶厂有限公司（Lucky Bell）专注于聚氨酯（PU）制品及软胶产品制造，拥有超过六十年丰富工业经验。我们位于中国肇庆及印度纳西克的生产基地均已取得 ISO 9001、RBA、SCAN 及 Wal-Mart FCCA 等多项国际认证。\n\n我们的产品涵盖运动安全头盔、挤压解压玩具、益智活动玩具、消费品以及办公家具配件（如座椅扶手、坐垫及电脑周边配件）。此外，姊妹公司 Neo-Fiber Company Limited 专注于缠绕成型复合材料制品。\n\n2016 年我们在印度成立合资企业 Satish Toy Manufacturing LLP，结合中国精湛的模具与工程研发优势及印度具竞争力的生产资源，让客户灵活选择在中国或印度进行双线采购与量产。欢迎客户提供样品、图纸及规格洽谈 OEM/ODM 合作。',
    },
    highlights: {
      en: 'Hong Kong HQ · Zhaoqing China Plant · Nashik India JV · Neo-Fiber Composites',
      zhHK: '香港總部 · 中國肇慶廠房 · 印度納西克合資工廠 · Neo-Fiber 複合材料',
      zhCN: '香港总部 · 中国肇庆厂房 · 印度纳西克合资工厂 · Neo-Fiber 复合材料',
    },
  },
  services: {
    sectionKey: 'services',
    title: {
      en: 'End-to-End OEM & ODM Turnkey Production',
      zhHK: '從概念設計至全球付運的一站式製造服務',
      zhCN: '从概念设计至全球发运的一站式制造服务',
    },
    subtitle: {
      en: 'From turning your product concept into a mass-production design, to tooling, molding, CNAS lab verification, and international shipping.',
      zhHK: '由概念轉化為適合量產的設計、製模、試產、成型塗裝，到通過 CNAS 化學及物理實驗室檢測並交付全球。',
      zhCN: '由概念转化为适合量产的设计、制模、试产、成型涂装，到通过 CNAS 化学及物理实验室检测并交付全球。',
    },
    body: {
      en: 'We take your design and produce physical models to visualize the end product. Once approved, our tooling team builds production-grade molds and runs engineering pilots for smooth manufacturing. Once finalized, we handle molding, surface decoration, assembly, retail packaging, and in-house chemical/physical safety verification for your target market.',
      zhHK: '我們先依據您的設計製作立體模型以確認外觀與手感；模型獲批後，工程團隊隨即製造量產模具並進行工程試產。定型後，廠內完成發泡或注塑成型、表面裝飾、組裝及包裝，並由自設化學及物理實驗室進行嚴格檢測，確保符合目標市場安全法規。',
      zhCN: '我们先依据您的设计制作立体模型以确认外观与手感；模型获批后，工程团队随即制造量产模具并进行工程试产。定型后，厂内完成发泡或注塑成型、表面装饰、组装及包装，并由自设化学及物理实验室进行严格检测，确保符合目标市场安全法规。',
    },
  },
  facilities: {
    sectionKey: 'facilities',
    title: {
      en: 'Certified Plants & Independent Testing Laboratories',
      zhHK: '國際認證廠房與獨立安全檢測實驗室',
      zhCN: '国际认证厂房与独立安全检测实验室',
    },
    subtitle: {
      en: '700,000 sq ft manufacturing campus in Zhaoqing, 5,000 sq ft CNAS lab in Shenzhen, and dual-source facility in Nashik, India.',
      zhHK: '肇慶 700,000 平方呎主廠房、深圳 5,000 平方呎 CNAS 化學實驗室及印度納西克合資生產線。',
      zhCN: '肇庆 700,000 平方呎主厂房、深圳 5,000 平方呎 CNAS 化学实验室及印度纳西克合资生产线。',
    },
    body: {
      en: 'Our facilities integrate specialized PU foam R&D, multi-tonnage injection molding, vacuum forming, ultrasonic welding, dust-free spray painting, pad printing, and digital inkjet printing—backed by independent ICP/GC-MS chemical testing and helmet impact rigs.',
      zhHK: '廠內整合專屬 PU 發泡材料研發部、注塑車間、吸塑成型、超聲波焊接、無塵噴塗線、移印及數碼噴印技術，並由獨立 ICP／GC-MS 化學檢測與頭盔衝擊實驗室全程把關。',
      zhCN: '厂内整合专属 PU 发泡材料研发部、注塑车间、吸塑成型、超声波焊接、无尘喷涂线、移印及数码喷印技术，并由独立 ICP/GC-MS 化学检测与头盔冲击实验室全程把关。',
    },
    meta: {
      labImageUrl: '/src/assets/images/facility_cnas_lab_1797518749776.jpg',
    },
  },
  contact: {
    sectionKey: 'contact',
    title: {
      en: 'Connect With Our Hong Kong Engineering Desk',
      zhHK: '聯絡香港總部工程及業務團隊',
      zhCN: '联系香港总部工程及业务团队',
    },
    subtitle: {
      en: 'Send samples, CAD drawings, or OEM/OBM volume inquiries directly to our Hong Kong headquarters.',
      zhHK: '歡迎透過下列表單寄送樣品需求、工程圖紙或 OEM／OBM 產品查詢。',
      zhCN: '欢迎通过下列表单寄送样品需求、工程图纸或 OEM/OBM 产品咨询。',
    },
    body: {
      en: 'Our Hong Kong coordination office works seamlessly with our Zhaoqing and Nashik engineering teams to provide rapid quotations, material recommendations, and compliance documentation.',
      zhHK: '香港總部統籌團隊與中國肇慶及印度納西克工程部門無縫協作，為您提供快速報價、物料選型建議及各國合規檢測文件。',
      zhCN: '香港总部统筹团队与中国肇庆及印度纳西克工程部门无缝协作，为您提供快速报价、物料选型建议及各国合规检测文件。',
    },
    meta: {
      phone: '+852 2758-4433, +852 2758-0191',
      fax: '+852 2799-9033, +852 2799-9091',
      email: 'marketing@luckybell.com',
      addressEn: 'Unit 704, 7/F., Sunbeam Centre, 27 Shing Yip Street, Kwun Tong, Kowloon, Hong Kong',
      addressZhHK: '香港九龍觀塘成業街 27 號日昇中心 7 樓 704 室',
      addressZhCN: '香港九龙观塘成业街 27 号日昇中心 7 楼 704 室',
    },
  },
  legal: {
    sectionKey: 'legal',
    title: {
      en: 'Legal Notices & Compliance Policies',
      zhHK: '法律聲明與合規政策',
      zhCN: '法律声明与合规政策',
    },
    subtitle: {
      en: 'Disclaimer, Terms of Use, and Privacy Policy for Lucky Bell Plastic Factory Limited.',
      zhHK: '鴻運塑膠廠有限公司免責聲明、使用條款及私隱政策。',
      zhCN: '鸿运塑胶厂有限公司免责声明、使用条款及隐私政策。',
    },
    body: {
      en: 'Disclaimer: Information and product specifications on this website are provided for commercial reference and OEM/ODM consultation. Specifications may change without prior notice.\n\nTerms of Use: All trademarks including Aerogo and Lucky Bell, product designs, and photography remain the intellectual property of Lucky Bell Plastic Factory Limited.\n\nPrivacy Policy: Inquiry contact details submitted through this website are used strictly to respond to your business or manufacturing inquiry and are never sold or shared with unrelated third parties.',
      zhHK: '免責聲明：本網站所載之產品資料及規格僅供商業參考及 OEM／ODM 洽談之用，規格如有更改恕不另行通知。\n\n使用條款：本網站內之商標（包括 Aerogo 及 Lucky Bell）、產品設計及圖片版權均屬鴻運塑膠廠有限公司所有。\n\n私隱政策：閣下透過本網站提交之聯絡資料僅用於回覆業務及製造查詢，絕不會出售或轉交予無關第三方。',
      zhCN: '免责声明：本网站所载之产品资料及规格仅供商业参考及 OEM/ODM 洽谈之用，规格如有更改恕不另行通知。\n\n使用条款：本网站内之商标（包括 Aerogo 及 Lucky Bell）、产品设计及图片版权均属鸿运塑胶厂有限公司所有。\n\n隐私政策：您通过本网站提交的联系资料仅用于回复业务及制造咨询，绝不会出售或转交予无关第三方。',
    },
  },
};

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'aerogo-375-raider',
    sku: 'AG-375-RAIDER',
    category: 'aerogo-helmets',
    isNew: true,
    isFeatured: true,
    status: 'active',
    sortOrder: 1,
    imageUrl: '/src/assets/images/product_aerogo_raider_1797518747252.jpg',
    name: {
      en: 'Aerogo Helmet 375 Raider',
      zhHK: 'Aerogo 375 Raider 運動頭盔',
      zhCN: 'Aerogo 375 Raider 运动头盔',
    },
    summary: {
      en: 'All-mountain and urban action sports helmet featuring dual-density impact liner and precision airflow channels.',
      zhHK: '專為山地騎行及極限運動設計的輕量防護頭盔，具備雙密度吸震內襯與高效透氣風道。',
      zhCN: '专为山地骑行及极限运动设计的轻量防护头盔，具备双密度吸震内衬与高效透气风道。',
    },
    description: {
      en: 'Engineered under our OBM Aerogo safety line, the 375 Raider combines an in-mold polycarbonate outer shell with high-impact EPS foam and washable moisture-wicking pads. Tested on our in-house helmet impact rig to meet Japan SG, Australia SAI, EN 1078, and CPSC standards.',
      zhHK: 'Aerogo 375 Raider 採用一體成型聚碳酸酯外殼搭配高密度緩衝內襯與可拆洗抗菌內墊，並於廠內頭盔衝擊測試室通過多項國際安全認證，支援 ODM／OBM 定制塗裝。',
      zhCN: 'Aerogo 375 Raider 采用一体成型聚碳酸酯外壳搭配高密度缓冲内衬与可拆洗抗菌内垫，并于厂内头盔冲击测试室通过多项国际安全认证，支持 ODM/OBM 定制涂装。',
    },
    specs: {
      material: 'In-Mold PC Shell + High-Density EPS Liner',
      dimensions: 'S/M (54-57cm), L/XL (58-61cm) · 285g',
      certifications: 'CPSC, EN 1078, Japan SG, Australia SAI',
      moq: '500 pcs per colorway',
    },
  },
  {
    id: 'aerogo-370-mcapture',
    sku: 'AG-370-MCAPTURE',
    category: 'aerogo-helmets',
    isNew: true,
    isFeatured: true,
    status: 'active',
    sortOrder: 2,
    imageUrl: '/src/assets/images/product_aerogo_mcapture_1797518748383.jpg',
    name: {
      en: 'Aerogo Helmet 370 M-Capture',
      zhHK: 'Aerogo 370 M-Capture 氣動頭盔',
      zhCN: 'Aerogo 370 M-Capture 气动头盔',
    },
    summary: {
      en: 'Aerodynamic commuter and road cycling helmet with micro-dial retention fit system and matte metallic finish.',
      zhHK: '流線型空氣動力學城市及公路單車頭盔，配備微調旋鈕鎖緊系統及啞光金屬塗裝。',
      zhCN: '流线型空气动力学城市及公路单车头盔，配备微调旋钮锁紧系统及哑光金属涂装。',
    },
    description: {
      en: 'Designed for streamlined airflow and lightweight comfort, the 370 M-Capture integrates 18 sculpted vents, dust-free spray finish, and magnetic buckle options. Available for OBM wholesale and custom OEM branding.',
      zhHK: '370 M-Capture 配備 18 個導流透氣孔及微調後枕固定器，採用無塵噴油與移印工藝，提供 OBM 現貨批發及品牌 OEM 貼牌服務。',
      zhCN: '370 M-Capture 配备 18 个导流透气孔及微调后枕固定器，采用无尘喷油与移印工艺，提供 OBM 现货批发及品牌 OEM 贴牌服务。',
    },
    specs: {
      material: 'Polycarbonate Shell + Multi-Density Foam',
      dimensions: 'M (55-58cm), L (59-62cm) · 255g',
      certifications: 'EN 1078, CPSC 1203, ISO 9001:2015',
      moq: '500 pcs per colorway',
    },
  },
  {
    id: 'pu-squeeze-sensory-series',
    sku: 'LB-TOY-204',
    category: 'toys',
    isNew: true,
    isFeatured: true,
    status: 'active',
    sortOrder: 3,
    imageUrl: '/src/assets/images/product_pu_squeeze_toys_1797518748788.jpg',
    name: {
      en: 'Tactile PU Squeeze & Sensory Toy Series',
      zhHK: 'PU 軟膠擠壓及感官益智玩具系列',
      zhCN: 'PU 软胶挤压及感官益智玩具系列',
    },
    summary: {
      en: 'Custom-molded slow-rise polyurethane squeeze toys and textured activity shapes screened for phthalate-free safety.',
      zhHK: '定制開模慢回彈聚氨酯擠壓玩具與紋理觸覺啟蒙玩具，經 CNAS 實驗室檢測確保不含鄰苯二甲酸鹽。',
      zhCN: '定制开模慢回弹聚氨酯挤压玩具与纹理触觉启蒙玩具，经 CNAS 实验室检测确保不含邻苯二甲酸盐。',
    },
    description: {
      en: 'Produced with our proprietary PU foam formulations in Zhaoqing and Nashik, these tactile squeeze and activity toys feature non-toxic water-based coatings, high tear resistance, and vibrant pad-printed details verified by Trusty Chemical Testing.',
      zhHK: '採用廠內獨家研發的環保 PU 發泡配方，具備優異抗撕裂性及無毒水性塗層，可於中國肇慶或印度納西克工廠雙線生產，符合歐美玩具安全標準。',
      zhCN: '采用厂内独家研发的环保 PU 发泡配方，具备优异抗撕裂性及无毒水性涂层，可于中国肇庆或印度纳西克工厂双线生产，符合欧美玩具安全标准。',
    },
    specs: {
      material: 'Non-Toxic Slow-Rebound Polyurethane Foam',
      dimensions: 'Custom 50mm – 180mm geometries',
      certifications: 'EN 71, ASTM F963, CPSIA, CNAS Screened',
      moq: '2,000 pcs per mold',
    },
  },
  {
    id: 'ergonomic-pu-chair-armrests',
    sku: 'LB-FUR-810',
    category: 'furniture-parts',
    isNew: false,
    isFeatured: true,
    status: 'active',
    sortOrder: 4,
    imageUrl: '/src/assets/images/product_furniture_pu_parts_1797518748317.jpg',
    name: {
      en: 'Ergonomic PU Chair Armrests & Cushions',
      zhHK: '人體工學 PU 辦公椅扶手及坐墊組件',
      zhCN: '人体工学 PU 办公椅扶手及坐垫组件',
    },
    summary: {
      en: 'Self-skinning integral foam armrests, contoured seat cushions, and soft-touch computer desk accessories.',
      zhHK: '自結皮一體成型 PU 座椅扶手、高回彈人體工學坐墊及軟觸感電腦桌面配件。',
      zhCN: '自结皮一体成型 PU 座椅扶手、高回弹人体工学坐垫及软触感电脑桌面配件。',
    },
    description: {
      en: 'Precision-molded integral-skin polyurethane furniture components engineered with internal steel or nylon inserts for BIFMA durability. Ideal for commercial task chairs, gaming seating, and ergonomic workstation peripherals.',
      zhHK: '內部整合鋼芯或尼龍骨架的自結皮聚氨酯配件，表面耐磨抗汗且觸感柔韌，專為高端商務辦公椅、電競椅及人體工學工作站設計製造。',
      zhCN: '内部整合钢芯或尼龙骨架的自结皮聚氨酯配件，表面耐磨抗汗且触感柔韧，专为高端商务办公椅、电竞椅及人体工学工作站设计制造。',
    },
    specs: {
      material: 'Integral-Skin Polyurethane + Steel/PA66 Core',
      dimensions: 'OEM CAD custom · Shore 45A–75A hardness',
      certifications: 'ANSI/BIFMA X5.1, REACH, RoHS',
      moq: '1,000 pairs',
    },
  },
  {
    id: 'technical-pu-foam-cores',
    sku: 'LB-PU-502',
    category: 'foam-products',
    isNew: false,
    isFeatured: false,
    status: 'active',
    sortOrder: 5,
    imageUrl: '/src/assets/images/hero_luckybell_manufacturing_1797518747398.jpg',
    name: {
      en: 'Custom Technical PU Foam Moldings',
      zhHK: '定制工業與消費級 PU 發泡成型件',
      zhCN: '定制工业与消费级 PU 发泡成型件',
    },
    summary: {
      en: 'Tailored polyurethane foam formulations engineered for impact absorption, acoustic damping, and protective liners.',
      zhHK: '按客戶需求調配密度與回彈特性的聚氨酯發泡件，適用於緩衝吸震、防撞內襯及工業保護部件。',
      zhCN: '按客户需求调配密度与回弹特性的聚氨酯发泡件，适用于缓冲吸震、防撞内衬及工业保护部件。',
    },
    description: {
      en: 'Developed by Top Chain’s dedicated PU foam R&D department, these molded foam components offer controlled density, flame-retardant options, and over-molded fabric or polymer integration.',
      zhHK: '由頂鏈 PU 發泡研發部門依應用場景精準調配配方，支援阻燃等級、抗菌處理及布料包覆一體成型工藝。',
      zhCN: '由顶链 PU 发泡研发部门依应用场景精准调配配方，支持阻燃等级、抗菌处理及布料包覆一体成型工艺。',
    },
    specs: {
      material: 'Engineered Open/Closed-Cell PU Foam',
      dimensions: 'Density 60–320 kg/m³ · Custom tooling',
      certifications: 'ISO 9001:2015, QC80000, REACH',
      moq: '1,500 pcs',
    },
  },
  {
    id: 'activity-toy-assortment',
    sku: 'LB-TOY-318',
    category: 'toys',
    isNew: false,
    isFeatured: false,
    status: 'active',
    sortOrder: 6,
    imageUrl: '/src/assets/images/product_pu_squeeze_toys_1797518748788.jpg',
    name: {
      en: 'Multi-Material Activity & Gift Toy Line',
      zhHK: '多材質益智活動玩具與促銷禮品系列',
      zhCN: '多材质益智活动玩具与促销礼品系列',
    },
    summary: {
      en: 'High-volume OEM injection-molded and soft-plastic activity toys with ultrasonic assembly and digital printing.',
      zhHK: '結合注塑、軟膠成型、超聲波焊接及數碼彩印工藝之大批量 OEM 益智玩具與品牌禮品。',
      zhCN: '结合注塑、软胶成型、超声波焊接及数码彩印工艺之大批量 OEM 益智玩具与品牌礼品。',
    },
    description: {
      en: 'Built for global toy brands and promotional campaigns, combining multi-cavity injection molding, ultrasonic welding, and electronic sound/light module integration in audited Walmart FCCA and Disney FAMA facilities.',
      zhHK: '於通過 Walmart FCCA 及 Disney FAMA 審核之廠房生產，支援電子聲光組件裝配及全自動移印／數碼噴印裝飾，交期穩定可靠。',
      zhCN: '于通过 Walmart FCCA 及 Disney FAMA 审核之厂房生产，支持电子声光组件装配及全自动移印/数码喷印装饰，交期稳定可靠。',
    },
    specs: {
      material: 'ABS, PP, TPE, Soft PVC & PU Foam',
      dimensions: 'Custom OEM gift & retail blister packs',
      certifications: 'Disney FAMA, Walmart FCCA, ICTI/RBA',
      moq: '3,000 pcs',
    },
  },
];

export const DEFAULT_NEWS: NewsItem[] = [
  {
    id: 'news-2017-extension',
    date: '2017-09-22',
    published: true,
    title: {
      en: 'New manufacturing extension in progress',
      zhHK: '肇慶生產基地新擴建工程順利推進',
      zhCN: '肇庆生产基地新扩建工程顺利推进',
    },
    summary: {
      en: 'Expanding automated PU molding bays and dedicated helmet testing lines at our Zhaoqing campus.',
      zhHK: '擴充自動化 PU 發泡生產車間及頭盔專用檢測線，進一步提升產能。',
      zhCN: '扩充自动化 PU 发泡生产车间及头盔专用检测线，进一步提升产能。',
    },
  },
  {
    id: 'news-2016-india-jv',
    date: '2016-04-01',
    published: true,
    title: {
      en: 'Lucky Bell establishes joint venture in India',
      zhHK: '鴻運於印度成立合資企業 Satish Toy Manufacturing LLP',
      zhCN: '鸿运于印度成立合资企业 Satish Toy Manufacturing LLP',
    },
    summary: {
      en: 'Formed Satish Toy Manufacturing LLP in Nashik, Maharashtra to offer China + India dual-sourcing flexibility.',
      zhHK: '於印度納西克設立合資玩具製造廠，為全球客戶提供中印雙地靈活供應鏈方案。',
      zhCN: '于印度纳西克设立合资玩具制造厂，为全球客户提供中印双地灵活供应链方案。',
    },
  },
  {
    id: 'news-2015-facility',
    date: '2015-12-01',
    published: true,
    title: {
      en: 'New building production facility completed',
      zhHK: '新廠房大樓及自動化生產設施正式落成',
      zhCN: '新厂房大楼及自动化生产设施正式落成',
    },
    summary: {
      en: 'Completed expansion at Top Chain Zhaoqing adding dust-free spray painting and physical safety laboratories.',
      zhHK: '肇慶高要頂鏈新大樓落成啟用，增設無塵噴漆車間及物理可靠性測試實驗室。',
      zhCN: '肇庆高要顶链新大楼落成启用，增设无尘喷漆车间及物理可靠性测试实验室。',
    },
  },
  {
    id: 'news-2012-50th',
    date: '2012-04-27',
    published: true,
    title: {
      en: 'Lucky Bell celebrates 50th anniversary',
      zhHK: '鴻運慶祝成立五十週年誌慶',
      zhCN: '鸿运庆祝成立五十周年志庆',
    },
    summary: {
      en: 'Marking five decades of polyurethane innovation, international OEM partnerships, and safety craftsmanship.',
      zhHK: '紀念半世紀以來在聚氨酯製造、國際 OEM 合作及安全品質上的堅守與創新。',
      zhCN: '纪念半世纪以来在聚氨酯制造、国际 OEM 合作及安全品质上的坚守与创新。',
    },
  },
];
