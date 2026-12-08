# 京生数智工作台 · 营销页

面向搜索引擎与生成式引擎（GEO）优化的单页营销站，主张「让表格加班，你准时下班」。

🔗 在线访问：https://1114991894.github.io/king-worker/  
🔗 产品与注册入口：https://worker.baijingzixun.top  
📞 联系：15158195310

## 页面内容
- 首屏：产品主张、核心数据、工作台自动运行界面
- 痛点：替表格打工的三个典型场景
- 核心能力：只录一次、自动催办、团队可视、当天上手
- 岗位入口：财务 / 采购 / 人事 / 生产 / 销售 / 电商运营
- 前后对比：对账、比价、日报的 Before / After
- 信任背书：产品保障与典型用户反馈
- 价格：个人版 ¥99、团队基础版 ¥299、团队高级版 ¥999、企业版定制
- FAQ：7 个结构化问答，同步输出 FAQPage 结构化数据
- 转化：联系二维码、电话、底部悬浮条与快速开通表单

## SEO / GEO 配置
- `index.html` 内嵌 JSON-LD：Organization / WebSite / WebPage / SoftwareApplication / FAQPage
- canonical、robots、Open Graph、Twitter Card 元信息
- `sitemap.xml`、`robots.txt`、`llms.txt`（面向大模型的站点摘要）
- 所有注册 / 体验 / 咨询按钮与表单提交统一跳转官方站点

## 文件结构
```
index.html          # 单页营销站（含结构化数据）
assets/css/style.css
assets/js/main.js
assets/favicon.svg
sitemap.xml
robots.txt
llms.txt
README.md
.nojekyll
```

## 本地预览
直接用浏览器打开 `index.html`，或在目录内启动静态服务：

```bash
python -m http.server 8080
```

## 发布
文件位于仓库 `main` 分支根目录，由 GitHub Pages 自动发布。已存在 `.nojekyll` 以确保静态资源原样提供。

© 2026 京生数智工作台 · 百鲸咨询
