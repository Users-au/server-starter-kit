# Users.au 服务端脚手架

![服务端应用用 users:read 权限读取用户目录](https://docs.users.au/images/integrations/server.svg)

此 Node.js 示例通过官方 Users.au SDK 读取项目用户目录中的一页。由项目所有者创建「服务端应用」，勾选「读取用户」权限（`users:read`）。

使用 Node.js 24.22.1 或兼容的新版 Node 24。将 `.env.example` 复制为 `.env`，在服务端填写 Issuer、Client ID 和 Client Secret，再执行：

```sh
npm ci
npm start
npm start -- --search sam@example.com
```

可把响应里的游标传给 `npm start -- --cursor <cursor>` 读取下一页。密钥只保存在服务端，建议用测试项目演示。执行 `npm test` 可验证请求格式。

[服务端应用接入指南](https://docs.users.au/zh/guide/server-user-management) · [English](README.md)
