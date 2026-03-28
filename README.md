# SoftieClub MCP Servers

团队 MCP (Model Context Protocol) Server 集合，统一管理所有 MCP 服务端，方便同事在 Claude Code / AI IDE 中调用。

## 目录

| MCP | 说明 | 工具数 |
|-----|------|--------|
| [airwallex](./airwallex/) | Airwallex 支付平台 API | 22 |

## 快速使用

每个 MCP 子目录都是独立的 Node.js 项目。以 Airwallex 为例：

```bash
cd airwallex
npm install
npm run build
```

然后在 Claude Code 的 `~/.claude.json` 中配置：

```json
{
  "mcpServers": {
    "airwallex": {
      "type": "stdio",
      "command": "node",
      "args": ["/path/to/MCP/airwallex/dist/index.js"],
      "env": {
        "AIRWALLEX_CLIENT_ID": "your_client_id",
        "AIRWALLEX_API_KEY": "your_api_key",
        "AIRWALLEX_ENVIRONMENT": "production"
      }
    }
  }
}
```

## 添加新 MCP

1. 在根目录创建新的子目录（如 `stripe/`）
2. 参考 `airwallex/` 的项目结构搭建
3. 更新本 README 的目录表
