# 星智AI：最小可部署版本

这是一个可部署到 Vercel 的手机网页 AI 助手原型。前端通过 `/api/chat` 调用服务端函数，再由服务端调用 OpenAI Responses API。

## 部署步骤（建议用电脑操作；手机浏览器也可尝试）

1. 解压 ZIP，把文件上传到一个新的 **GitHub 私有仓库**。
2. 登录 https://vercel.com ，选择 **Add New → Project**，导入这个 GitHub 仓库并部署。
3. 在 Vercel 项目打开 **Settings → Environment Variables**。
4. 新增变量：
   - Name：`OPENAI_API_KEY`
   - Value：粘贴你自己的 OpenAI API 密钥（不要发给任何人）
   - Environment：至少勾选 Production；建议 Preview 也配置
5. 保存后，到 **Deployments** 对最新部署执行 Redeploy。
6. 打开 Vercel 给你的 `*.vercel.app` 地址，在手机上测试聊天。

## 重要说明

- 这是第一版网页原型，不是已上架 App Store 的原生 iPhone App；可先在 iPhone Safari 打开并“添加到主屏幕”。
- API Key 只放在 Vercel 的服务端环境变量中，绝不能写进 `index.html` 或公开仓库。
- API 调用会产生 OpenAI API 费用；ChatGPT 订阅与 API 计费通常分开。请在 OpenAI 平台设置预算/用量提醒。
- 示例使用 `gpt-6.2-astra` 模型名；如果你的 API 项目没有该模型权限，请在 `api/chat.js` 中换成你账户可用的模型。
- 正式公开给其他用户前，还需要增加登录、速率限制、滥用防护、隐私政策和用量控制。
