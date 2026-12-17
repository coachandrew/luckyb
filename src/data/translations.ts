import type { Language, ProductCategory } from '../types';

export interface UILabels {
  brandName: string;
  nav: {
    catalog: string;
    about: string;
    services: string;
    facilities: string;
    contact: string;
  };
  adminBtn: string;
  adminConsoleBtn: string;
  searchPlaceholder: string;
  heroExploreBtn: string;
  heroQuoteBtn: string;
  metrics: {
    experienceVal: string;
    experienceLabel: string;
    facilityVal: string;
    facilityLabel: string;
    labVal: string;
    labLabel: string;
    sourcingVal: string;
    sourcingLabel: string;
  };
  catalog: {
    kicker: string;
    heading: string;
    subtitle: string;
    filterAll: string;
    filterNew: string;
    newTag: string;
    featuredTag: string;
    viewSpecs: string;
    inquireProduct: string;
    emptyState: string;
    clearFilters: string;
    categories: Record<ProductCategory, string>;
    specsLabels: {
      sku: string;
      material: string;
      dimensions: string;
      certifications: string;
      moq: string;
    };
  };
  about: {
    kicker: string;
    pillarsTitle: string;
  };
  services: {
    kicker: string;
    steps: { num: string; title: string; desc: string }[];
  };
  facilities: {
    kicker: string;
    newsKicker: string;
    newsHeading: string;
    locations: {
      name: string;
      location: string;
      details: string;
      accreditations: string;
    }[];
  };
  contact: {
    kicker: string;
    officeHeading: string;
    telLabel: string;
    faxLabel: string;
    emailLabel: string;
    addressLabel: string;
    formHeading: string;
    nameLabel: string;
    companyLabel: string;
    emailInputLabel: string;
    phoneLabel: string;
    skuLabel: string;
    messageLabel: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    sendAnotherBtn: string;
  };
  footer: {
    copyright: string;
    disclaimer: string;
    terms: string;
    privacy: string;
    adminAccess: string;
  };
  close: string;
}

export const UI_LABELS: Record<Language, UILabels> = {
  en: {
    brandName: 'Lucky Bell',
    nav: {
      catalog: 'Catalog',
      about: 'About Us',
      services: 'Services',
      facilities: 'Facilities',
      contact: 'Contact',
    },
    adminBtn: 'Admin',
    adminConsoleBtn: 'Admin Console',
    searchPlaceholder: 'Search products, SKUs, or news...',
    heroExploreBtn: 'Explore Catalog',
    heroQuoteBtn: 'Request OEM Quote',
    metrics: {
      experienceVal: '60+ Years',
      experienceLabel: 'Polyurethane & Toy Craftsmanship',
      facilityVal: '700,000 sq ft',
      facilityLabel: 'Zhaoqing China Production Campus',
      labVal: 'CNAS Accredited',
      labLabel: 'Independent Chemical & Impact Labs',
      sourcingVal: 'China + India',
      sourcingLabel: 'Dual-Source Manufacturing Flexibility',
    },
    catalog: {
      kicker: 'Product Catalog & ODM/OBM New Arrivals',
      heading: 'Engineered Polyurethane & Protective Gear',
      subtitle: 'Browse our flagship Aerogo helmets, tactile PU squeeze toys, ergonomic furniture components, and custom OEM/ODM molds.',
      filterAll: 'All Products',
      filterNew: 'New ODM / OBM',
      newTag: 'New ODM/OBM',
      featuredTag: 'Featured',
      viewSpecs: 'Specifications',
      inquireProduct: 'Request Quote for This SKU',
      emptyState: 'No products match your current filter or search.',
      clearFilters: 'Reset Filters',
      categories: {
        'aerogo-helmets': 'Aerogo Helmets',
        toys: 'Toys',
        'foam-products': 'Foam Products',
        'furniture-parts': 'Furniture Parts',
      },
      specsLabels: {
        sku: 'Model / SKU',
        material: 'Material',
        dimensions: 'Dimensions / Fit',
        certifications: 'Certifications',
        moq: 'Standard MOQ',
      },
    },
    about: {
      kicker: 'Corporate Profile',
      pillarsTitle: 'Global Manufacturing Footprint',
    },
    services: {
      kicker: 'One-Stop OEM & ODM Workflow',
      steps: [
        { num: '01', title: 'Concept & Industrial Design', desc: 'Translating brand briefs and drawings into manufacturable 3D CAD concepts.' },
        { num: '02', title: 'Sculpting & Prototyping', desc: 'Rapid work-like models and tactile foam formulation trials for sign-off.' },
        { num: '03', title: 'Precision Tooling & Pilots', desc: 'In-house steel/aluminum mold fabrication and engineering pilot runs.' },
        { num: '04', title: 'Molding & Surface Decoration', desc: 'PU foam molding, injection molding, dust-free spray painting, and pad/inkjet printing.' },
        { num: '05', title: 'CNAS Chemical & Physical Lab', desc: 'ICP, GC-MS restricted substance screening and helmet impact certification.' },
        { num: '06', title: 'Assembly & Global Dispatch', desc: 'Final electronics/soft-goods assembly, retail packaging, and China/India export.' },
      ],
    },
    facilities: {
      kicker: 'Facilities & Quality Assurance',
      newsKicker: 'Corporate Updates',
      newsHeading: 'Milestones & News',
      locations: [
        {
          name: 'Trusty Chemical Testing',
          location: 'Pingshan, Shenzhen',
          details: '5,000 sq ft independent chemical laboratory equipped with ICP and GC-MS machines to test raw materials and finished products for restricted substances including heavy metals and phthalates.',
          accreditations: 'CNAS Accredited (2011) · Hasbro Accredited (2010)',
        },
        {
          name: 'Top Chain Plastic & Metal Manufacturing Co., Ltd.',
          location: 'Gaoyao, Zhaoqing, China (Est. 2004)',
          details: '700,000 sq ft campus with injection molding, PU foam molding & R&D, vacuum forming, ultrasonic welding, dust-free spray painting, pad & digital inkjet printing, electronics assembly, soft goods die-cutting & sewing, and a physical safety lab with helmet impact testing.',
          accreditations: 'ISO 9001:2015 · RBA · SCAN · Walmart FCCA · Disney FAMA · QC80000 · Japan SG · Australia SAI',
        },
        {
          name: 'Satish Toy Manufacturing LLP',
          location: 'Nashik, Maharashtra, India (JV Est. 2016)',
          details: '100,000 sq ft production & storage facility producing mechanical/electronic role-play toys, blasters, and foam darts via injection molding, spray painting, pad printing, and assembly, supported by an in-house physical lab and nearby partner mold shop.',
          accreditations: 'ISO 9001:2015 · RBA · SMETA · SCAN · Walmart FCCA · Target RS&S · Disney FAMA',
        },
      ],
    },
    contact: {
      kicker: 'Hong Kong Headquarters & OEM Desk',
      officeHeading: 'Hong Kong Office',
      telLabel: 'Telephone',
      faxLabel: 'Facsimile',
      emailLabel: 'Email',
      addressLabel: 'Address',
      formHeading: 'Submit an OEM / Product Inquiry',
      nameLabel: 'Full Name',
      companyLabel: 'Company / Brand',
      emailInputLabel: 'Business Email',
      phoneLabel: 'Phone Number',
      skuLabel: 'Reference SKU (Optional)',
      messageLabel: 'Project Details, Drawings, or Order Volume',
      submitBtn: 'Send Inquiry',
      submittingBtn: 'Sending...',
      successTitle: 'Inquiry Received',
      successBody: 'Thank you for contacting Lucky Bell. Our Hong Kong engineering and sales team will respond shortly.',
      sendAnotherBtn: 'Send Another Inquiry',
    },
    footer: {
      copyright: '© 2010 - 2026 Lucky Bell Plastic Factory Limited. All Rights Reserved.',
      disclaimer: 'Disclaimer',
      terms: 'Terms of Use',
      privacy: 'Privacy Policy',
      adminAccess: 'Admin Login',
    },
    close: 'Close',
  },
  'zh-HK': {
    brandName: 'Lucky Bell 鴻運',
    nav: {
      catalog: '產品目錄',
      about: '關於我們',
      services: '服務範圍',
      facilities: '生產設施',
      contact: '聯絡我們',
    },
    adminBtn: '管理登入',
    adminConsoleBtn: '管理後台',
    searchPlaceholder: '搜尋產品、型號或最新消息...',
    heroExploreBtn: '瀏覽產品目錄',
    heroQuoteBtn: '索取 OEM 報價',
    metrics: {
      experienceVal: '60+ 年',
      experienceLabel: '聚氨酯及軟膠製造經驗',
      facilityVal: '700,000 平方呎',
      facilityLabel: '中國肇慶大型生產基地',
      labVal: 'CNAS 認證',
      labLabel: '獨立化學及物理衝擊實驗室',
      sourcingVal: '中國 + 印度',
      sourcingLabel: '靈活雙地採購及生產線',
    },
    catalog: {
      kicker: '產品目錄及 ODM/OBM 新品',
      heading: '精密聚氨酯製品與防護裝備',
      subtitle: '瀏覽我們自主品牌 Aerogo 運動頭盔、PU 發泡減壓玩具、人體工學傢俱配件及定制 OEM/ODM 模具方案。',
      filterAll: '全部產品',
      filterNew: 'ODM / OBM 新品',
      newTag: '新品 ODM/OBM',
      featuredTag: '精選',
      viewSpecs: '查看規格',
      inquireProduct: '查詢此型號報價',
      emptyState: '沒有符合目前篩選或搜尋條件的產品。',
      clearFilters: '重設篩選',
      categories: {
        'aerogo-helmets': 'Aerogo 頭盔',
        toys: '玩具系列',
        'foam-products': '發泡製品',
        'furniture-parts': '傢俱配件',
      },
      specsLabels: {
        sku: '產品型號 / SKU',
        material: '主要物料',
        dimensions: '尺寸 / 規格',
        certifications: '安全認證',
        moq: '標準起訂量',
      },
    },
    about: {
      kicker: '公司簡介',
      pillarsTitle: '全球生產佈局與認證',
    },
    services: {
      kicker: '一站式 OEM / ODM 製造流程',
      steps: [
        { num: '01', title: '概念與工業設計', desc: '將客戶設計藍圖及需求轉化為適合量產的 3D 結構方案。' },
        { num: '02', title: '雕塑打樣與配方測試', desc: '快速製作仿真手辦模型並研發專屬 PU 發泡物料配方。' },
        { num: '03', title: '精密製模與工程試產', desc: '自設鋼模／鋁模車間並進行工程試產以確保量產流暢。' },
        { num: '04', title: '成型加工與表面塗裝', desc: '提供 PU 發泡、注塑成型、無塵噴油、移印及數碼噴印。' },
        { num: '05', title: 'CNAS 化學及物理檢測', desc: '配備 ICP 及 GC-MS 檢測限用物質及頭盔衝擊安全測試。' },
        { num: '06', title: '裝配包裝與全球付運', desc: '完成電子／軟件裝配、零售包裝並安排中印兩地出口付運。' },
      ],
    },
    facilities: {
      kicker: '廠房設施與品質保證',
      newsKicker: '企業動態',
      newsHeading: '最新消息與里程碑',
      locations: [
        {
          name: '誠信化學檢測中心 (Trusty Chemical Testing)',
          location: '中國深圳坪山',
          details: '佔地 5,000 平方呎之獨立化學實驗室，配備 ICP 及 GC-MS 精密儀器，為原材料及成品進行重金屬與鄰苯二甲酸鹽等限用物質測試。',
          accreditations: 'CNAS 認證 (2011) · Hasbro 認可實驗室 (2010)',
        },
        {
          name: '高要頂鏈塑膠五金製品有限公司',
          location: '中國廣東肇慶高要（2004 年成立）',
          details: '佔地 700,000 平方呎，涵蓋注塑、PU 發泡及材料研發、吸塑、超聲波焊接、無塵噴油、移印及數碼噴印、電子裝配、軟件裁切車縫及配備頭盔衝擊機之物理測試室。',
          accreditations: 'ISO 9001:2015 · RBA · SCAN · Walmart FCCA · Disney FAMA · QC80000 · 日本 SG · 澳洲 SAI',
        },
        {
          name: 'Satish Toy Manufacturing LLP',
          location: '印度馬哈拉施特拉邦納西克（2016 年合資成立）',
          details: '擁有 100,000 平方呎生產及倉儲空間，主力製造機械／電子角色扮演玩具、發射器及發泡軟彈，具備注塑、噴油、移印、裝配、廠內物理實驗室及鄰近模具合作夥伴。',
          accreditations: 'ISO 9001:2015 · RBA · SMETA · SCAN · Walmart FCCA · Target RS&S · Disney FAMA',
        },
      ],
    },
    contact: {
      kicker: '香港總部及業務查詢',
      officeHeading: '香港辦事處',
      telLabel: '電話',
      faxLabel: '傳真',
      emailLabel: '電郵',
      addressLabel: '地址',
      formHeading: '提交 OEM / 產品查詢',
      nameLabel: '聯絡人姓名',
      companyLabel: '公司 / 品牌名稱',
      emailInputLabel: '商業電郵',
      phoneLabel: '聯絡電話',
      skuLabel: '參考產品型號（選填）',
      messageLabel: '項目詳情、圖紙說明或預計數量',
      submitBtn: '發送查詢',
      submittingBtn: '發送中...',
      successTitle: '已收到您的查詢',
      successBody: '感謝聯絡 Lucky Bell。我們的香港工程及業務團隊將盡快與您聯繫。',
      sendAnotherBtn: '再次發送查詢',
    },
    footer: {
      copyright: '© 2010 - 2026 Lucky Bell 鴻運塑膠廠有限公司 版權所有。',
      disclaimer: '免責聲明',
      terms: '使用條款',
      privacy: '私隱政策',
      adminAccess: '管理員登入',
    },
    close: '關閉',
  },
  'zh-CN': {
    brandName: 'Lucky Bell 鸿运',
    nav: {
      catalog: '产品目录',
      about: '关于我们',
      services: '服务范围',
      facilities: '生产设施',
      contact: '联系我们',
    },
    adminBtn: '管理登录',
    adminConsoleBtn: '管理后台',
    searchPlaceholder: '搜索产品、型号或最新动态...',
    heroExploreBtn: '浏览产品目录',
    heroQuoteBtn: '申请 OEM 报价',
    metrics: {
      experienceVal: '60+ 年',
      experienceLabel: '聚氨酯及软胶制造经验',
      facilityVal: '700,000 平方呎',
      facilityLabel: '中国肇庆大型生产基地',
      labVal: 'CNAS 认证',
      labLabel: '独立化学及物理冲击实验室',
      sourcingVal: '中国 + 印度',
      sourcingLabel: '灵活双地采购及生产线',
    },
    catalog: {
      kicker: '产品目录及 ODM/OBM 新品',
      heading: '精密聚氨酯制品与防护装备',
      subtitle: '浏览自主品牌 Aerogo 运动头盔、PU 发泡解压玩具、人体工学家具配件及定制 OEM/ODM 模具方案。',
      filterAll: '全部产品',
      filterNew: 'ODM / OBM 新品',
      newTag: '新品 ODM/OBM',
      featuredTag: '精选',
      viewSpecs: '查看规格',
      inquireProduct: '咨询此型号报价',
      emptyState: '没有符合当前筛选或搜索条件的产品。',
      clearFilters: '重置筛选',
      categories: {
        'aerogo-helmets': 'Aerogo 头盔',
        toys: '玩具系列',
        'foam-products': '发泡制品',
        'furniture-parts': '家具配件',
      },
      specsLabels: {
        sku: '产品型号 / SKU',
        material: '主要材质',
        dimensions: '尺寸 / 规格',
        certifications: '安全认证',
        moq: '标准起订量',
      },
    },
    about: {
      kicker: '公司简介',
      pillarsTitle: '全球生产布局与认证',
    },
    services: {
      kicker: '一站式 OEM / ODM 制造流程',
      steps: [
        { num: '01', title: '概念与工业设计', desc: '将客户设计蓝图及需求转化为适合量产的 3D 结构方案。' },
        { num: '02', title: '雕塑打样与配方测试', desc: '快速制作仿真手办模型并研发专属 PU 发泡物料配方。' },
        { num: '03', title: '精密制模与工程试产', desc: '自设钢模/铝模车间并进行工程试产以确保量产顺畅。' },
        { num: '04', title: '成型加工与表面涂装', desc: '提供 PU 发泡、注塑成型、无尘喷油、移印及数码喷印。' },
        { num: '05', title: 'CNAS 化学及物理检测', desc: '配备 ICP 及 GC-MS 检测限用物质及头盔冲击安全测试。' },
        { num: '06', title: '装配包装与全球发运', desc: '完成电子/软件装配、零售包装并安排中印两地出口发运。' },
      ],
    },
    facilities: {
      kicker: '厂房设施与质量保证',
      newsKicker: '企业动态',
      newsHeading: '最新消息与里程碑',
      locations: [
        {
          name: '诚信化学检测中心 (Trusty Chemical Testing)',
          location: '中国深圳坪山',
          details: '占地 5,000 平方呎的独立化学实验室，配备 ICP 及 GC-MS 精密仪器，为原材料及成品进行重金属与邻苯二甲酸盐等限用物质测试。',
          accreditations: 'CNAS 认证 (2011) · Hasbro 认可实验室 (2010)',
        },
        {
          name: '高要顶链塑胶五金制品有限公司',
          location: '中国广东肇庆高要（2004 年成立）',
          details: '占地 700,000 平方呎，涵盖注塑、PU 发泡及材料研发、吸塑、超声波焊接、无尘喷油、移印及数码喷印、电子装配、软包裁切车缝及配备头盔冲击机的物理测试室。',
          accreditations: 'ISO 9001:2015 · RBA · SCAN · Walmart FCCA · Disney FAMA · QC80000 · 日本 SG · 澳洲 SAI',
        },
        {
          name: 'Satish Toy Manufacturing LLP',
          location: '印度马哈拉施特拉邦纳西克（2016 年合资成立）',
          details: '拥有 100,000 平方呎生产及仓储空间，主力制造机械/电子角色扮演玩具、发射器及发泡软弹，具备注塑、喷油、移印、装配、厂内物理实验室及邻近模具合作伙伴。',
          accreditations: 'ISO 9001:2015 · RBA · SMETA · SCAN · Walmart FCCA · Target RS&S · Disney FAMA',
        },
      ],
    },
    contact: {
      kicker: '香港总部及业务咨询',
      officeHeading: '香港办事处',
      telLabel: '电话',
      faxLabel: '传真',
      emailLabel: '电邮',
      addressLabel: '地址',
      formHeading: '提交 OEM / 产品咨询',
      nameLabel: '联系人姓名',
      companyLabel: '公司 / 品牌名称',
      emailInputLabel: '商务电邮',
      phoneLabel: '联系电话',
      skuLabel: '参考产品型号（选填）',
      messageLabel: '项目详情、图纸说明或预计数量',
      submitBtn: '发送咨询',
      submittingBtn: '发送中...',
      successTitle: '已收到您的咨询',
      successBody: '感谢联系 Lucky Bell。我们的香港工程及业务团队将尽快与您联系。',
      sendAnotherBtn: '再次发送咨询',
    },
    footer: {
      copyright: '© 2010 - 2026 Lucky Bell 鸿运塑胶厂有限公司 版权所有。',
      disclaimer: '免责声明',
      terms: '使用条款',
      privacy: '隐私政策',
      adminAccess: '管理员登录',
    },
    close: '关闭',
  },
};
