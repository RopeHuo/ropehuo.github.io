import type { ResumeContent } from './types'

export const resumeContent: ResumeContent = {
  meta: {
    title: '简历',
    description: 'RopeHuo 的简历：软件工程师，8 年经验，工作围绕前端、AI 与全栈（Node）展开。',
  },
  header: {
    index: '[3]',
    label: 'resume',
    role: '软件工程师',
    experience: '8 年经验',
    printLabel: '打印 / PDF',
    printNote: '点右上角「打印 / PDF」，用浏览器打印可以得到一份干净的简历。',
  },
  contacts: [
    { label: 'Email', value: 'RopeHuo@163.com', href: 'mailto:RopeHuo@163.com' },
    { label: 'GitHub', value: 'github.com/RopeHuo', href: 'https://github.com/RopeHuo', external: true },
    { label: '博客园', value: 'cnblogs.com/rope', href: 'https://www.cnblogs.com/rope', external: true },
  ],
  intro:
    '2016 年开始接触前端，2018 年正式从事开发。做过大厂业务研发，也带过前端小组；熟悉 React / Vue / 小程序与 Node.js。工作围绕前端、AI、全栈展开，后端主要用 Node 接服务端业务、接口、数据与部署。习惯把一次性的人工流程，整理成可复用的工具、用例和资产。',
  sections: {
    skills: '技能清单',
    experience: '工作经历',
    projects: '项目经验',
    education: '教育背景',
    writing: '文章',
  },
  skillGroups: [
    {
      label: 'AI 应用',
      items: ['LLM 接口接入', 'Agent Skills', 'MCP Server', 'Prompt 工程', 'AIGC 生图 / 视频'],
    },
    {
      label: '前端',
      items: ['TypeScript', 'JavaScript', 'React', 'Vue', 'NuxtJS', 'Pinia / Vuex / Redux'],
    },
    {
      label: '全栈',
      items: [
        'Node.js',
        'EggJS',
        'Express / Koa',
        '接口设计',
        'MySQL / MongoDB / Redis',
        '部署',
      ],
    },
    {
      label: '多端',
      items: ['微信小程序', 'uni-app', 'Taro', 'Electron', '鸿蒙适配', '企业微信 JS-SDK'],
    },
    {
      label: '工程化与测试',
      items: ['Vite', 'Webpack', 'micro-app', 'qiankun', 'Playwright', 'Jest', 'ECharts'],
    },
    {
      label: '协作',
      items: ['Git', 'GitHub Actions', '私有 npm', '技术文档'],
    },
  ],
  experience: [
    {
      company: '某互联网大厂',
      role: '软件工程师',
      period: '2022 — 至今',
      points: [
        '负责多条零售业务线的 B/C 端研发，覆盖 Web、小程序与 App 多端。',
        '负责 AI 开发助手的会话与卡片渲染层；参与 AI 生图与 Agent 物料能力建设，把 AI 接进建品、客服与对话等业务流程。',
        '负责通用测试智能体的 Agent Skills + MCP Server 搭建，支持页面盲探与按源码生成 Playwright 用例；负责企业微信 AIGC 专项。',
        '推动前后端分离、系统融合、CDN 化、骨架屏、灰度发布、小程序 SaaS 化与鸿蒙适配；用 Node / EggJS 承接服务端业务、接口与数据链路。',
        '负责网关管理平台、商家与门店风险管控、反爬治理、监控与埋点 SDK 接入；也做自研 VSCode 插件、UI 组件库与多页面脚手架，形成可复用的工程方案。',
      ],
    },
    {
      company: '某电商科技公司',
      role: '高级前端开发工程师 / 前端组长',
      period: '2020 — 2022',
      points: [
        '负责消费品牌积分商城多端开发，基于 uni-app 一套代码产出小程序与 App，用 ECharts 完成多个数据图表页面。',
        '项目后期升任前端组长，带小组支撑项目运行并整理技术规范。',
        '主导内部 ERP 系统开发，搭建私有 npm 仓库并发布多个项目插件，参与后端需求联调，获评优秀员工。',
      ],
    },
    {
      company: '某电商公司',
      role: '前端开发工程师',
      period: '2019 — 2020',
      points: ['负责主要项目的多端版本开发与服务器部署，完成技术架构设计与老旧依赖升级。'],
    },
    {
      company: '某软件服务公司',
      role: '前端开发工程师',
      period: '2018 — 2019',
      points: ['负责公司前端开发，推动技术文档与代码规范梳理，促进团队规范化开发。'],
    },
  ],
  education: {
    degree: '本科',
    major: '计算机科学与技术',
  },
  articles: [
    {
      title: '我现在怎么用 AI 写前端：三条稳定的工作流',
      href: 'https://ropehuo.github.io/blog/ai-workflow',
      source: '本站',
    },
    {
      title: '重 Skill、轻 MCP：把测试智能体拆成两层',
      href: 'https://ropehuo.github.io/blog/qa-agent-skill-mcp',
      source: '本站',
    },
    {
      title: '一套代码，多个小程序：配置驱动的 SaaS 化实践',
      href: 'https://ropehuo.github.io/blog/mini-program-saas',
      source: '本站',
    },
  ],
}
