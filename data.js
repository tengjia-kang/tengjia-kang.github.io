/*
 * 网站内容的唯一维护入口。双语字段统一使用 { en: "…", zh: "…" }。
 * 空字符串 / null 表示暂不展示；请仅填写已经确认的真实信息。
 * 详细示例见本文件底部和 README.md。
 */
window.SITE_DATA = {
  site: {
    title: "Tengjia Kang's Homepage",
    url: "https://tengjia-kang.github.io/",
    description: {
      en: "Academic homepage of Tengjia Kang, a Ph.D. student at Harbin Institute of Technology, researching 3D Computer Vision, Spatial Intelligence, and World Models.",
      zh: "康腾甲的学术主页。哈尔滨工业大学软件工程博士研究生，研究兴趣包括3D视觉、空间智能和世界模型。"
    }
  },
  profile: {
    name: { en: "Tengjia Kang", zh: "康腾甲" },
    initials: "TK",
    role: { en: "Ph.D. Student", zh: "博士研究生" },
    institution: { en: "Harbin Institute of Technology", zh: "哈尔滨工业大学" },
    location: { en: "Harbin, China", zh: "中国·哈尔滨" },
    portrait: {
      src: "https://tengjia-kang-research.oss-cn-beijing.aliyuncs.com/90e281c76a4b05ec789e95271ef67ed2.jpg", // 例如 "assets/images/portrait.webp"；留空显示姓名首字母。
      alt: { en: "Portrait of Tengjia Kang", zh: "康腾甲的个人头像" }
    },
    intro: {
      en: "I am a Ph.D. student in Software Engineering at Harbin Institute of Technology. My research interests include 3D Computer Vision, Spatial Intelligence, and World Models.",
      zh: "我是哈尔滨工业大学软件工程博士研究生，研究兴趣包括3D视觉、空间智能和世界模型。"
    },
    about: {
      en: "I am pursuing a Ph.D. in Software Engineering at Harbin Institute of Technology. I received my M.Eng. in Software Engineering from Ocean University of China and my B.Eng. in Materials Science and Engineering from Zhengzhou University. My research interests span 3D Computer Vision, Spatial Intelligence, and World Models. My research experience includes text-to-3D scene retrieval, adversarial 3D meshes, and scientific simulation and visualization.",
      zh: "我目前在哈尔滨工业大学攻读软件工程博士学位，研究兴趣包括3D视觉、空间智能和世界模型。我曾在中国海洋大学获得软件工程硕士学位，在郑州大学获得材料科学与工程学士学位。我的科研经历涉及文本驱动的三维场景检索、对抗三维网格，以及科学仿真与可视化。"
    }
  },
  links: {
    github: "https://github.com/tengjia-kang",
    email: "kangtengjia@stu.hit.edu.cn", // 学术邮箱，来源于本人提供的 CV。
    scholar: "",
    orcid: ""
  },
  research: [
    {
      id: "3d-vision",
      label: "3D CV",
      title: { en: "3D Computer Vision", zh: "3D视觉" },
      description: {
        en: "Computational methods for perceiving and understanding three-dimensional structure from visual data.",
        zh: "关注从视觉数据中感知与理解三维结构的计算方法。"
      }
    },
    {
      id: "spatial-intelligence",
      label: "SI",
      title: { en: "Spatial Intelligence", zh: "空间智能" },
      description: {
        en: "Methods for understanding spatial relationships and reasoning about three-dimensional environments.",
        zh: "关注空间关系理解与三维环境推理的方法。"
      }
    },
    {
      id: "world-models",
      label: "WM",
      title: { en: "World Models", zh: "世界模型" },
      description: {
        en: "Learning models of environments to support perception, prediction, and reasoning.",
        zh: "关注环境建模及其在感知、预测与推理中的应用。"
      }
    }
  ],
  education: [
    {
      institution: { en: "Harbin Institute of Technology", zh: "哈尔滨工业大学" },
      role: { en: "Ph.D. Student in Software Engineering", zh: "软件工程博士研究生" },
      period: { en: "Aug 2025 – Jun 2029 (expected)", zh: "2025.08 – 2029.06（预计）" },
      details: { en: "Harbin, China", zh: "中国·哈尔滨" }
    },
    {
      institution: { en: "Ocean University of China", zh: "中国海洋大学" },
      role: { en: "M.Eng. in Software Engineering", zh: "软件工程硕士" },
      period: { en: "Aug 2022 – Jun 2025", zh: "2022.08 – 2025.06" },
      details: { en: "Qingdao, China", zh: "中国·青岛" }
    },
    {
      institution: { en: "Zhengzhou University", zh: "郑州大学" },
      role: { en: "B.Eng. in Materials Science and Engineering", zh: "材料科学与工程学士" },
      period: { en: "2017 – 2021", zh: "2017 – 2021" },
      details: { en: "Zhengzhou, China", zh: "中国·郑州" }
    }
  ],
  publications: [
    {
      id: "objbridge-2027",
      status: "accepted", // CV 标注为已接收、待发表；暂无公开 PDF。
      title: {
        en: "ObjBridge: Bridging Object-Level Language–3D Models to Text-to-Scene Retrieval",
        zh: "ObjBridge: Bridging Object-Level Language–3D Models to Text-to-Scene Retrieval"
      },
      authors: ["Tengjia Kang", "Fanghui Sun", "Jilong Zhang", "He Hao", "Ying Ma"],
      year: 2027,
      venue: { en: "AAAI Conference on Artificial Intelligence (AAAI 2027)", zh: "AAAI人工智能会议（AAAI 2027）" },
      links: { pdf: "", doi: "", project: "", code: "", bibtex: "assets/publications/objbridge-2027.bib" },
      thumbnail: null
    },
    {
      id: "vicam3d-2026",
      status: "preprint",
      title: {
        en: "ViCam3D: Geometry-Supervised Virtual Cameras for Text-3D Scene Retrieval",
        zh: "ViCam3D: Geometry-Supervised Virtual Cameras for Text-3D Scene Retrieval"
      },
      authors: ["Tengjia Kang", "Fanghui Sun", "Jilong Zhang", "He Hao", "Xingchen Chen", "Bairui Luan", "Ying Ma"],
      year: 2026,
      venue: { en: "arXiv:2611.38902", zh: "arXiv:2611.38902" },
      links: {
        pdf: "https://arxiv.org/pdf/2611.38902",
        arxiv: "https://arxiv.org/abs/2611.38902",
        doi: "", project: "", code: "",
        bibtex: "assets/publications/vicam3d-2026.bib"
      },
      thumbnail: null
    },
    {
      id: "tpam-2024",
      status: "published",
      title: {
        en: "TPAM: Transferable Perceptual-constrained Adversarial Meshes",
        zh: "TPAM: Transferable Perceptual-constrained Adversarial Meshes"
      },
      authors: ["Tengjia Kang", "Yuezun Li", "Jiaran Zhou", "Shiqing Xin", "Junyu Dong", "Changhe Tu"],
      year: 2024,
      venue: {
        en: "Pacific Graphics 2024 — Short Papers and Posters",
        zh: "Pacific Graphics 2024 — 短论文与海报"
      },
      publisher: "Eurographics Association",
      doi: "10.2312/PG.20241285",
      links: {
        pdf: "https://diglib.eg.org/bitstreams/9c0e0bce-7089-4298-81cd-3c70bf3d5477/download",
        doi: "https://doi.org/10.2312/pg.20241285",
        project: "",
        code: "https://github.com/tengjia-kang/TPAM",
        bibtex: "assets/publications/tpam-2024.bib"
      },
      thumbnail: null
    }
  ],
  projects: [
    {
      id: "nev-supply-chain-risks",
      title: {
        en: "Collaborative Perception and Assessment Model for Multi-Source Risks in New Energy Vehicle Supply Chains",
        zh: "新能源汽车供应链多源风险协同感知与评估模型"
      },
      period: { en: "Nov 2026 – Present", zh: "2026.11 – 至今" },
      role: { en: "Project member", zh: "项目成员" },
      funding: {
        en: "National Science and Technology Major Project on Intelligent Manufacturing Systems and Robotics",
        zh: "国家科技重大专项（智能制造系统与机器人）"
      },
      grantNumber: "2026ZD1616602",
      description: {
        en: "Contributing to model research and development for collaborative perception and assessment of multi-source risks in new energy vehicle supply chains.",
        zh: "参与新能源汽车供应链多源风险协同感知与评估模型的研究与开发。"
      },
      technologies: [], image: null,
      links: { website: "", github: "", paper: "" }
    },
    {
      id: "mesh-generation",
      title: { en: "Mesh Generation Across Application Scenarios", zh: "面向多应用场景的网格生成" },
      period: { en: "Aug 2022 – Dec 2024", zh: "2022.08 – 2024.12" },
      role: { en: "Key contributor", zh: "主要参与者" },
      funding: { en: "National Natural Science Foundation of China (NSFC), Young Scientists Fund", zh: "国家自然科学基金青年科学基金项目" },
      grantNumber: "62102380",
      description: {
        en: "Researched transferable adversarial 3D meshes under perceptual constraints. This work resulted in TPAM, published in the Short Papers and Posters proceedings of Pacific Graphics 2024.",
        zh: "参与感知约束下可迁移对抗三维网格研究，相关成果 TPAM 发表于 Pacific Graphics 2024 短论文与海报论文集。"
      },
      technologies: [], image: null,
      links: { website: "", github: "https://github.com/tengjia-kang/TPAM", paper: "https://doi.org/10.2312/pg.20241285" }
    },
    {
      id: "deep-sea-mining-plumes",
      title: { en: "Deep-Sea Mining Plume Simulation and Visualization", zh: "深海采矿羽流仿真与可视化" },
      period: { en: "Nov 2022 – Nov 2024", zh: "2022.11 – 2024.11" },
      role: { en: "Research contributor", zh: "研究参与者" },
      funding: { en: "National Key R&D Program of China", zh: "国家重点研发计划" },
      description: {
        en: "Contributed to a virtual simulation system for monitoring and simulating the impacts of deep-sea mining plumes. Built polymetallic nodule models and a pipeline for generating ore distributions across seabed mining areas.",
        zh: "参与深海采矿羽流影响监测与仿真虚拟系统开发，构建多金属结核模型，并开发海底采矿区域矿石分布生成流程。"
      },
      technologies: [], image: null,
      links: { website: "", github: "", paper: "" }
    }
  ],
  awards: [
    { title: { en: "National Scholarship", zh: "国家奖学金" }, year: 2024 },
    { title: { en: "Academic Scholarship, Ocean University of China", zh: "中国海洋大学学业奖学金" }, year: 2024 }
  ],
  skills: [
    { category: { en: "Programming", zh: "编程语言" }, items: ["Python", "C/C++"] },
    { category: { en: "Deep learning", zh: "深度学习" }, items: ["PyTorch", "TensorFlow"] },
    { category: { en: "3D vision & geometry", zh: "3D视觉与几何" }, items: ["OpenCV", "libigl", "Taichi"] },
    { category: { en: "Languages", zh: "语言" }, items: [{ en: "English — CET-6 (2020)", zh: "英语：大学英语六级（2020）" }] }
  ],
  news: [
    { date: "2026-12", text: { en: "One paper has been accepted to AAAI." } },
    { date: "2026-11", text: { en: "ViCam3D is now available on arXiv.", zh: "ViCam3D 预印本已上线 arXiv。" }, url: "https://arxiv.org/abs/2611.38902" },
    { date: "2025-08", text: { en: "I started my Ph.D. at Harbin Institute of Technology.", zh: "我开始在哈尔滨工业大学攻读博士学位。" } },
    { date: "2024-10", text: { en: "TPAM appeared in the Pacific Graphics 2024 Short Papers and Posters proceedings.", zh: "TPAM 收录于 Pacific Graphics 2024 短文与海报论文集。" }, url: "https://doi.org/10.2312/pg.20241285" }
  ],
  cv: {
    enabled: true, // 由 scripts/generate-cv.mjs 生成；仅验证通过才显示下载按钮。
    path: "assets/cv.pdf"
  }
};

// 所有界面翻译集中在此，内容翻译在上方对应的数据字段中维护。
window.SITE_I18N = {
  en: {
    awardsTitle: "Honors & awards", skillsTitle: "Skills & languages",
    publicationStatusAccepted: "Accepted · to appear", publicationStatusPublished: "Published", publicationStatusPreprint: "Preprint",
    funding: "Funding", grantNumber: "Grant / project no.", arxiv: "arXiv",
    navLabel: "Main navigation", home: "Home", about: "About", research: "Research",
    publications: "Publications", projects: "Projects", education: "Education", cv: "CV",
    news: "News", skip: "Skip to content", menuOpen: "Open navigation", menuClose: "Close navigation",
    language: "Language", themeDark: "Switch to dark mode", themeLight: "Switch to light mode",
    academicHomepage: "Academic homepage", researchInterests: "Research interests",
    aboutTitle: "About me", researchTitle: "Research interests", publicationsTitle: "Publications",
    projectsTitle: "Research projects", educationTitle: "Education", newsTitle: "News",
    cvTitle: "Curriculum vitae", publicationsEmpty: "Publication details will be added here.",
    projectsEmpty: "Research project details will be added here.",
    cvEmpty: "A curriculum vitae will be shared here when available.",
    allYears: "All years", yearFilter: "Filter publications by year",
    publicationCount: "Showing {count} publications", pdf: "PDF", doi: "DOI",
    projectPage: "Project page", code: "Code", projectLink: "Website", paper: "Paper",
    downloadCV: "Download CV", cvFormat: "PDF document", bibtex: "BibTeX", email: "Email",
    scholar: "Google Scholar", orcid: "ORCID", github: "GitHub",
    footerBuilt: "Built with GitHub Pages", backToTop: "Back to top",
    portraitPlaceholder: "Initials of {name}", notFoundTitle: "Page not found",
    notFoundText: "This page may have moved. You can return to the academic homepage below.",
    returnHome: "Return to homepage"
  },
  zh: {
    awardsTitle: "荣誉与奖励", skillsTitle: "技能与语言",
    publicationStatusAccepted: "已接收 · 待发表", publicationStatusPublished: "已发表", publicationStatusPreprint: "预印本",
    funding: "资助项目", grantNumber: "项目／基金编号", arxiv: "arXiv",
    navLabel: "主导航", home: "首页", about: "关于", research: "研究", publications: "论文",
    projects: "项目", education: "教育", cv: "简历", news: "动态", skip: "跳至正文",
    menuOpen: "展开导航", menuClose: "收起导航", language: "语言",
    themeDark: "切换至深色模式", themeLight: "切换至浅色模式", academicHomepage: "学术个人主页",
    researchInterests: "研究兴趣", aboutTitle: "关于我", researchTitle: "研究兴趣",
    publicationsTitle: "学术论文", projectsTitle: "科研项目", educationTitle: "教育经历",
    newsTitle: "学术动态", cvTitle: "学术简历", publicationsEmpty: "论文信息将在补充后展示于此。",
    projectsEmpty: "科研项目信息将在补充后展示于此。", cvEmpty: "学术简历将在准备就绪后提供。",
    allYears: "全部年份", yearFilter: "按年份筛选论文", publicationCount: "共显示 {count} 篇论文",
    pdf: "PDF", doi: "DOI", projectPage: "项目主页", code: "代码", projectLink: "项目网站",
    paper: "论文", downloadCV: "下载简历", cvFormat: "PDF 文档", bibtex: "BibTeX", email: "邮箱",
    scholar: "谷歌学术", orcid: "ORCID", github: "GitHub", footerBuilt: "使用 GitHub Pages 构建",
    backToTop: "返回顶部", portraitPlaceholder: "{name}的姓名首字母", notFoundTitle: "未找到页面",
    notFoundText: "此页面可能已迁移，你可以通过下方链接返回学术主页。", returnHome: "返回主页"
  }
};

/*
添加论文：将以下对象复制进 publications 的 [] 内，替换为真实内容。
不要取消示例注释后直接发布；year 必须填写真实的数字年份。
{
  title: { en: "真实英文标题", zh: "中文标题（也可保持原文）" },
  authors: ["Tengjia Kang", "其他真实作者"],
  year: null,
  venue: { en: "真实期刊或会议", zh: "真实期刊或会议" },
  links: { pdf: "", doi: "", project: "", code: "", bibtex: "" },
  thumbnail: null
  // 可选：thumbnail: { src: "assets/images/paper.webp", alt: { en: "…", zh: "…" } }
}

添加项目：复制进 projects。无图片、无技术标签、无链接均可正常展示。
{
  title: { en: "真实项目名称", zh: "真实项目名称" },
  period: { en: "真实项目时间", zh: "真实项目时间" },
  description: { en: "真实项目简介", zh: "真实项目简介" },
  technologies: [],
  image: null,
  links: { website: "", github: "", paper: "" }
}

添加动态：复制进 news，date 填写真实 ISO 日期，例如 YYYY-MM-DD。
{
  date: "",
  text: { en: "真实学术动态", zh: "真实学术动态" },
  url: ""
}
*/
