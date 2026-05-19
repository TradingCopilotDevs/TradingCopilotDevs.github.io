# TradingCopilot 文档站

这是 TradingCopilot 的 VitePress 文档站源码，发布到 GitHub Pages。

原始项目源码位于 [TradingCopilotDevs/TradingCopilot](https://github.com/TradingCopilotDevs/TradingCopilot)，官方 Docker Compose 部署文件见 [docker-compose.yml](https://github.com/TradingCopilotDevs/TradingCopilot/blob/main/docker-compose.yml)。

## 本地开发

```bash
npm ci
npm run docs:dev
```

## 构建

```bash
npm run docs:build
```

构建产物位于 `docs/.vitepress/dist`，CI 会在 `main` 分支更新后自动发布到 GitHub Pages。
