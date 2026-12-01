# MoonTV-config

> MoonTV / LunaTV / 月饼TV / KatelyaT 视频源订阅配置中心
> 仓库：`https://github.com/heardic/MoonTV-config`

本项目整理并维护一套可直接导入 MoonTV / LunaTV 类客户端的采集接口配置，同时提供 API 健康检测、Base58 订阅转换、Cloudflare 中转代理与网页编辑器。

---

## 订阅链接

### 原始 JSON

```text
https://raw.githubusercontent.com/heardic/MoonTV-config/main/config.json
```

### Base58 订阅（客户端订阅格式）

部署 `CORSAPI/_worker.js` 后：

```text
https://<你的Worker域名>/?format=2&source=full
https://<你的Worker域名>/?format=2&source=jin18
https://<你的Worker域名>/?format=2&source=jingjian
```

也可以直接使用仓库内预生成的文本：

```text
https://raw.githubusercontent.com/heardic/MoonTV-config/main/MoonTV-config.txt
https://raw.githubusercontent.com/heardic/MoonTV-config/main/jin18.txt
https://raw.githubusercontent.com/heardic/MoonTV-config/main/jingjian.txt
```

### 本地生成

```bash
npm install
npm run encode
```

---

## 配置源对比

| 配置源 | 说明 | 订阅文本 |
| --- | --- | --- |
| `full` | 全部接口（TV + AV） | `MoonTV-config.txt` |
| `jin18` | 仅普通内容（TV-） | `jin18.txt` |
| `jingjian` | `api_1` ~ `api_72` 段 | `jingjian.txt` |

---

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `config.json` | 主配置源文件 |
| `MoonTV-config.json` / `.txt` | 完整版配置 / Base58 订阅 |
| `jin18.json` / `.txt` | 普通内容版 |
| `jingjian.json` / `.txt` | 精简版 |
| `check_api.js` | 接口可用性探测 |
| `update_readme.js` | 把检测结果写回 README |
| `config.js` | 源清单与图标元数据 |
| `encode.js` | JSON 转 Base58 |
| `CORSAPI/_worker.js` | Cloudflare 代理 + 订阅转换 |
| `web-editor/` | 纯前端配置编辑器 |
| `.github/workflows/` | 每日检测 / Pages 部署 |
| `report.md` | 自动生成的健康报告 |

---

## Worker 参数

| 参数 | 说明 | 可选值 |
| --- | --- | --- |
| `url` | 代理任意采集接口 | 任意合法 URL |
| `format` | 输出格式 | `0`/`raw`、`1`/`proxy`、`2`/`base58`、`3`/`proxy-base58` |
| `source` | 配置源 | `jin18`、`jingjian`、`full` |
| `prefix` | 自定义代理前缀 | 任意代理地址 |
| `errors` | 查看错误日志 | `?errors&limit=10` |

详见 [CORSAPI/README.md](CORSAPI/README.md)。

---

## 网页编辑器

打开 `web-editor/index.html`，或部署 Pages 后访问 `https://heardic.github.io/MoonTV-config/`：
导入 / 导出配置、增删改源、按名称搜索、一键复制订阅链接。

---

# API 健康报告（每日自动检测API状态）

<!-- 以下区块由 .github/workflows/build-check-encode.yml 每日自动更新，请勿手动编辑 -->

## API 状态（最近更新：等待首次自动检测）

- 总 API 数量：-
- 成功 API 数量：-
- 失败 API 数量：-
- 平均可用率：-%
- 完美可用率（100%）：- 个
- 高可用率（80%-99%）：- 个
- 中等可用率（50%-79%）：- 个
- 低可用率（<50%）：- 个

<div style="font-size: 11px;">

<!-- API_TABLE_START -->
| 状态 | 资源名称 | 地址 | API | 搜索功能 | 成功次数 | 失败次数 | 成功率 | 最近7天趋势 |
|------|---------|-----|-----|---------|---------:|--------:|-------:|--------------|
| 等待 | 等待首次自动检测 | - | - | - | - | - | - | - |
<!-- API_TABLE_END -->

---

## 本地运行

```bash
npm install            # check_api.js 依赖 axios
node check_api.js      # 生成 report.md
node update_readme.js  # 回写 README 报告区
node encode.js         # 生成 Base58 订阅文本
```

需要 Node.js 18+。

---

## 免责声明

1. 本仓库仅整理互联网上公开可见的采集接口地址与配置格式，不存储、不托管、不分发任何音视频文件。
2. 内容仅用于配置格式学习与技术研究，不保证接口的可用性、准确性或合法性。
3. 使用前请自行评估当地法律法规与版权要求，由此产生的一切后果由使用者自行承担。
4. MoonTV、LunaTV 等第三方项目与本仓库无隶属或授权关系。
5. 如权利方认为某条接口侵犯其权益，请提交 Issue，核实后尽快移除。
