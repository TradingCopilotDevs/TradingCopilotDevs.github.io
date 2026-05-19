# 端到端工作流

本页把 TradingCopilot 的核心能力串成可执行工作流。你可以先按最小路径跑通，再逐步接入更多外部服务。

## 消息到会议

适合希望从 Telegram 或 RSS/Atom 自动发现研究主题的团队。

```mermaid
flowchart TD
  sub[创建消息订阅] --> bind[绑定过滤器和研究团队]
  bind --> collect[采集消息]
  collect --> save[保存 ingested message]
  save --> queue[加入过滤队列]
  queue --> ai[AI 过滤]
  ai --> ignore{过滤决策}
  ignore -->|ignore| done1[忽略]
  ignore -->|observe| watch[进入观察列表]
  ignore -->|meeting| meeting[创建投研会议]
  meeting --> stream[查看会议事件流]
  stream --> recap[复盘和归档]
```

### 操作步骤

1. 配置 AI 提供商，确认模型调用成功。
2. 创建研究团队，并检查团队角色。
3. 创建消息过滤器，描述需要忽略、观察和触发会议的条件。
4. 添加 Telegram 或 RSS/Atom 订阅。
5. 将订阅绑定到一个或多个研究团队。
6. 手动触发采集或等待轮询。
7. 在摄取消息列表查看过滤状态。
8. 对 `meeting` 决策生成的会议查看事件流和结论。

### 验证

- 订阅列表显示上次采集时间。
- 摄取消息从 `unfiltered` 进入 `filtering`，最终变为 `filtered` 或 `failed`。
- `meeting` 决策为每个 message/team 组合最多创建一个会议。
- 日志中没有 AI 认证失败、队列连接失败或采集解析错误。

## 行情到唤醒

适合围绕标的价格、涨跌幅或事件条件触发后续研究。

```mermaid
flowchart TD
  symbol[维护标的和自选] --> quote[获取实时行情]
  quote --> plan[创建唤醒计划]
  plan --> check[后台检查条件]
  check --> met{条件满足?}
  met -->|否| reschedule[重新调度]
  reschedule --> check
  met -->|是| fire[触发计划]
  fire --> meeting[创建后续会议]
  meeting --> status[计划进入 fired]
```

### 操作步骤

1. 同步或添加 A 股标的。
2. 将关注标的加入研究团队自选。
3. 确认实时行情和历史数据可用。
4. 创建唤醒计划，选择时间、指标或事件条件。
5. 等待后台调度检查。
6. 条件满足后查看自动创建的会议。

### 验证

- 标的能返回报价。
- 唤醒计划处于 `active`。
- 条件未满足时计划会继续等待。
- 条件满足后计划进入 `fired`，并生成会议或后续动作记录。

## 会议到模拟交易

适合把研究结论沉淀为模拟盘动作，用于回测自己的决策流程。

```mermaid
flowchart TD
  team[研究团队] --> account[绑定模拟账户]
  account --> risk[绑定风险配置]
  team --> meeting[运行投研会议]
  meeting --> idea[形成交易想法]
  idea --> order[创建模拟订单]
  order --> riskcheck[风险检查]
  riskcheck --> ok{通过?}
  ok -->|否| rejected[订单 rejected]
  ok -->|是| fill[成交或等待]
  fill --> position[更新持仓]
  position --> perf[更新绩效]
```

### 操作步骤

1. 创建模拟账户。
2. 创建风险配置并绑定账户。
3. 将账户绑定到研究团队。
4. 运行会议并记录交易假设。
5. 创建模拟订单。
6. 查看订单状态、成交、持仓和绩效。

### 验证

- 账户已启用。
- 账户绑定了风险配置。
- 订单失败时有明确拒绝原因。
- 成交后持仓、权益快照和绩效指标更新。
