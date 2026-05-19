import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  lang: 'zh-CN',
  title: 'TradingCopilot 文档',
  description: '自托管 AI 投研会议与 A 股模拟交易系统文档',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/assets/tradingcopilot-icon.png' }],
    ['meta', { name: 'theme-color', content: '#1f6feb' }]
  ],
  themeConfig: {
    logo: '/assets/tradingcopilot-icon.png',
    siteTitle: 'TradingCopilot',
    nav: [
      { text: '用户手册', link: '/manual/overview' },
      { text: '部署运维', link: '/deploy/docker-compose' },
      { text: '开发者', link: '/development/architecture' },
      { text: 'API', link: '/reference/api' },
      { text: '源码', link: 'https://github.com/TradingCopilotDevs/TradingCopilot' }
    ],
    sidebar: [
      {
        text: '用户手册',
        items: [
          { text: '手册概览', link: '/manual/overview' },
          { text: '快速开始', link: '/manual/getting-started' },
          { text: '首次初始化', link: '/manual/first-run' },
          { text: '端到端工作流', link: '/manual/workflows' },
          { text: 'AI 模型配置', link: '/manual/ai' },
          { text: '消息订阅', link: '/manual/messages' },
          { text: '行情与自选', link: '/manual/market' },
          { text: '投研会议', link: '/manual/meetings' },
          { text: '唤醒计划', link: '/manual/wake-plans' },
          { text: '模拟交易', link: '/manual/paper-trading' },
          { text: '日志与排障', link: '/manual/logs-troubleshooting' },
          { text: '常见问题', link: '/manual/faq' }
        ]
      },
      {
        text: '部署运维',
        items: [
          { text: 'Docker Compose', link: '/deploy/docker-compose' },
          { text: '生产部署', link: '/deploy/production' },
          { text: '配置说明', link: '/deploy/configuration' },
          { text: '安全与数据', link: '/deploy/security-data' }
        ]
      },
      {
        text: '参考',
        items: [
          { text: '配置参考', link: '/reference/configuration' },
          { text: 'API 契约', link: '/reference/api' },
          { text: '数据库契约', link: '/reference/database' },
          { text: '状态与枚举', link: '/reference/states' }
        ]
      },
      {
        text: '开发者',
        items: [
          { text: '架构概览', link: '/development/architecture' },
          { text: '前端交互指南', link: '/development/frontend' },
          { text: '集成测试', link: '/development/integration' },
          { text: '测试矩阵', link: '/development/test-matrix' },
          { text: '贡献指南', link: '/development/contributing' },
          { text: '文档写作规范', link: '/development/docs-style' },
          { text: 'ADR 0001', link: '/adr/0001-modular-monolith-jsonapi' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/TradingCopilotDevs/TradingCopilot' }
    ],
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    },
    editLink: {
      pattern: 'https://github.com/TradingCopilotDevs/TradingCopilotDevs.github.io/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    footer: {
      message: 'TradingCopilot 不提供投资建议，所有内容仅用于研究、测试和学习。',
      copyright: 'Copyright © 2026 TradingCopilotDevs'
    }
  },
  mermaid: {
    startOnLoad: true,
    securityLevel: 'strict',
    theme: 'base',
    themeVariables: {
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      background: '#ffffff',
      mainBkg: '#e8f8ef',
      primaryColor: '#e8f8ef',
      primaryTextColor: '#061b49',
      primaryBorderColor: '#00b84f',
      secondaryColor: '#eef7fb',
      secondaryTextColor: '#061b49',
      secondaryBorderColor: '#13b8e8',
      tertiaryColor: '#ffffff',
      tertiaryTextColor: '#061b49',
      tertiaryBorderColor: '#d9e5ef',
      lineColor: '#0a2a5c',
      textColor: '#061b49',
      edgeLabelBackground: '#ffffff',
      clusterBkg: '#f7fbfd',
      clusterBorder: '#13b8e8',
      nodeBorder: '#00b84f',
      defaultLinkColor: '#0a2a5c',
      titleColor: '#061b49',
      noteBkgColor: '#eef7fb',
      noteTextColor: '#061b49',
      noteBorderColor: '#13b8e8',
      actorBkg: '#e8f8ef',
      actorBorder: '#00b84f',
      actorTextColor: '#061b49',
      actorLineColor: '#0a2a5c',
      signalColor: '#0a2a5c',
      signalTextColor: '#061b49',
      labelBoxBkgColor: '#eef7fb',
      labelBoxBorderColor: '#13b8e8',
      labelTextColor: '#061b49',
      loopTextColor: '#061b49',
      activationBkgColor: '#e8f8ef',
      activationBorderColor: '#00b84f',
      sequenceNumberColor: '#ffffff',
      sectionBkgColor: '#e8f8ef',
      altSectionBkgColor: '#eef7fb',
      gridColor: '#d9e5ef',
      c0: '#00b84f',
      c1: '#13b8e8',
      c2: '#0a2a5c',
      c3: '#e8f8ef',
      stateBkg: '#e8f8ef',
      stateBorder: '#00b84f',
      stateLabelColor: '#061b49',
      stateTextColor: '#061b49'
    }
  }
}))
