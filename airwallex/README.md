# Airwallex MCP Server

基于 Airwallex REST API 构建的 MCP Server，支持账户查询、收付款管理、外汇操作等。

## 安装

```bash
npm install
npm run build
```

## 配置

需要以下环境变量（或通过 CLI 参数传入）：

| 变量 | 说明 | 必填 |
|------|------|------|
| `AIRWALLEX_CLIENT_ID` | API Client ID | ✅ |
| `AIRWALLEX_API_KEY` | API Key | ✅ |
| `AIRWALLEX_ENVIRONMENT` | `production` 或 `demo` | 默认 `production` |

## 工具列表（22 个）

### 账户 & 余额

| 工具 | 说明 | 类型 |
|------|------|------|
| `get_account_info` | 获取当前账户信息 | 只读 |
| `get_balances` | 获取所有币种当前余额 | 只读 |
| `get_balance_history` | 查询余额变动历史 | 只读 |

### 收款 & 退款

| 工具 | 说明 | 类型 |
|------|------|------|
| `list_payment_intents` | 列出收款意向 | 只读 |
| `get_payment_intent` | 获取收款意向详情 | 只读 |
| `list_refunds` | 列出退款记录 | 只读 |
| `create_refund` | 创建退款 | 写入 |

### 付款 & 收款人

| 工具 | 说明 | 类型 |
|------|------|------|
| `list_transfers` | 列出转账记录 | 只读 |
| `get_transfer` | 获取转账详情 | 只读 |
| `list_beneficiaries` | 列出收款人 | 只读 |
| `get_beneficiary` | 获取收款人详情 | 只读 |

### 外汇

| 工具 | 说明 | 类型 |
|------|------|------|
| `get_fx_rates` | 获取实时汇率 | 只读 |
| `create_fx_quote` | 创建报价锁定汇率 | 写入 |
| `list_conversions` | 列出货币转换记录 | 只读 |
| `create_conversion` | 执行货币转换 | 写入 |

### 财务 & 对账

| 工具 | 说明 | 类型 |
|------|------|------|
| `list_financial_transactions` | 列出财务交易记录 | 只读 |
| `list_invoices` | 列出发票 | 只读 |
| `get_invoice` | 获取发票详情 | 只读 |
| `list_global_accounts` | 列出全球收款账户 | 只读 |
| `get_global_account` | 获取全球账户详情 | 只读 |
| `list_settlements` | 列出结算记录 | 只读 |
| `get_settlement` | 获取结算详情 | 只读 |

### 争议

| 工具 | 说明 | 类型 |
|------|------|------|
| `list_disputes` | 列出争议/拒付记录 | 只读 |
| `get_dispute` | 获取争议详情 | 只读 |

## 认证机制

使用 Airwallex 的 Client ID + API Key 换取 Bearer Token，Token 有效期 30 分钟，客户端自动在 25 分钟时刷新。

## 使用示例

在 Claude Code 中直接用自然语言：

- "查一下当前各币种余额"
- "最近 7 天有哪些成功的收款？"
- "USD 兑 CNY 汇率"
- "列出所有未解决的争议"
