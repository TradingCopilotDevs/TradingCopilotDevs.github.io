---
layout: home

hero:
  name: TradingCopilot
  text: 自托管 AI 投研会议与 A 股模拟交易系统
  tagline: 把消息订阅、市场数据、AI 多角色讨论、唤醒计划和模拟盘执行整合到一个可部署的 Web 控制台中。
  image:
    src: /assets/tradingcopilot-logo.png
    alt: TradingCopilot logo
  actions:
    - theme: brand
      text: 阅读手册
      link: /manual/overview
    - theme: alt
      text: 部署到 Docker
      link: /deploy/docker-compose
    - theme: alt
      text: API 契约
      link: /reference/api
    - theme: alt
      text: 原始项目
      link: https://github.com/TradingCopilotDevs/TradingCopilot

features:
  - title: AI 投研会议
    details: 围绕主题启动多角色讨论，支持事件流、上下文、工具调用、复盘和会议重启。
  - title: 消息订阅与过滤
    details: 支持 Telegram 与 RSS/Atom 来源，使用 AI 对消息执行忽略、观察或触发会议等分诊。
  - title: A 股行情与自选
    details: 集成 A 股代码识别、实时行情、历史数据和按团队隔离的自选列表。
  - title: 模拟交易
    details: 支持账户、风险配置、订单、成交、持仓、权益快照和交易时段处理。
  - title: 唤醒计划
    details: 按价格、涨跌幅、行情条件或消息事件触发后续投研。
  - title: 一体化部署
    details: 使用 Docker Compose 启动 PostgreSQL/TimescaleDB、Redis 和 TradingCopilot 应用容器。
---

## 投资风险声明

TradingCopilot 不提供投资建议。所有市场分析、AI 输出和模拟交易结果仅用于研究、测试和学习，真实投资风险由使用者自行承担。
