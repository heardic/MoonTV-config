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

## API 状态（最近更新：2026-12-26 05:51 CST）

- 总 API 数量：95
- 成功 API 数量：73
- 失败 API 数量：22
- 平均可用率：76.2%
- 完美可用率（100%）：62 个
- 高可用率（80%-99%）：9 个
- 中等可用率（50%-79%）：1 个
- 低可用率（<50%）：23 个

<div style="font-size: 11px;">

<!-- API_TABLE_START -->
| 状态 | 资源名称 | 地址 | API | 搜索功能 | 成功次数 | 失败次数 | 成功率 | 最近7天趋势 |
|------|---------|-----|-----|---------|---------:|--------:|-------:|--------------|
| ✅ | AV-155资源 | [Link](https://155api.com) | [Link](https://155api.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-91麻豆 | [Link](https://91md.me) | [Link](https://91md.me/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-JKUN资源 | [Link](https://jkunzyapi.com) | [Link](https://jkunzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-乐播资源 | - | [Link](https://lbapi9.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-奥斯卡资源 | [Link](https://aosikazy.com) | [Link](https://aosikazy.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-奶香香 | [Link](https://Naixxzy.com) | [Link](https://Naixxzy.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-番号资源 | - | [Link](http://fhapi9.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-精品资源 | [Link](https://www.jingpinx.com) | [Link](https://www.jingpinx.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-辣椒资源 | [Link](https://apilj.com) | [Link](https://apilj.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-鲨鱼资源 | [Link](https://shayuapi.com) | [Link](https://shayuapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | iqiyi资源 | - | [Link](https://www.iqiyizyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-1080资源 | [Link](https://api.1080zyku.com) | [Link](https://api.1080zyku.com/inc/api_mac10.php) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-360资源 | [Link](https://360zy.com) | [Link](https://360zy.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-CK资源 | [Link](https://ckzy.me) | [Link](https://ckzy.me/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-ikun资源 | [Link](https://ikunzyapi.com) | [Link](https://ikunzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-U酷资源 | [Link](https://api.ukuapi.com) | [Link](https://api.ukuapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-U酷资源 | [Link](https://api.ukuapi88.com) | [Link](https://api.ukuapi88.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-wujinapi无尽 | - | [Link](https://api.wujinapi.cc/api.php/provide/vod) | 不匹配 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-光速资源 | [Link](https://api.guangsuapi.com) | [Link](https://api.guangsuapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-最大点播 | [Link](http://zuidazy.me) | [Link](http://zuidazy.me/api.php/provide/vod) | 不匹配 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-最大资源 | [Link](https://api.zuidapi.com) | [Link](https://api.zuidapi.com/api.php/provide/vod) | 不匹配 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-卧龙点播 | [Link](https://collect.wolongzyw.com) | [Link](https://collect.wolongzyw.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-卧龙资源 | [Link](https://wolongzyw.com) | [Link](https://wolongzyw.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-天涯资源 | [Link](https://tyyszy.com) | [Link](https://tyyszy.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-如意资源 | - | [Link](https://cj.rycjapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-无尽资源 | - | [Link](https://api.wujinapi.com/api.php/provide/vod) | 不匹配 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-无尽资源 | - | [Link](https://api.wujinapi.me/api.php/provide/vod) | 不匹配 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-无尽资源 | - | [Link](https://api.wujinapi.net/api.php/provide/vod) | 不匹配 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-旺旺短剧 | [Link](https://wwzy.tv) | [Link](https://wwzy.tv/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-旺旺资源 | [Link](https://api.wwzy.tv) | [Link](https://api.wwzy.tv/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-暴风资源 | - | [Link](https://bfzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-樱花资源 | - | [Link](https://m3u8.apiyhzy.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-牛牛点播 | [Link](https://api.niuniuzy.me) | [Link](https://api.niuniuzy.me/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-电影天堂资源 | [Link](http://caiji.dyttzyapi.com) | [Link](http://caiji.dyttzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-神马云 | [Link](https://api.1080zyku.com) | [Link](https://api.1080zyku.com/inc/apijson.php/) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-红牛资源 | [Link](https://www.hongniuzy2.com) | [Link](https://www.hongniuzy2.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-索尼资源 | - | [Link](https://suoniapi.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-茅台资源 | [Link](https://caiji.maotaizy.cc) | [Link](https://caiji.maotaizy.cc/api.php/provide/vod) | 无结果 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-虎牙资源 | [Link](https://www.huyaapi.com) | [Link](https://www.huyaapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-豪华资源 | [Link](https://hhzyapi.com) | [Link](https://hhzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-速博资源 | - | [Link](https://subocaiji.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-金鹰点播 | [Link](https://jinyingzy.com) | [Link](https://jinyingzy.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-金鹰资源 | [Link](https://jyzyapi.com) | [Link](https://jyzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-閃電资源 | [Link](https://sdzyapi.com) | [Link](https://sdzyapi.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-非凡资源 | [Link](https://cj.ffzyapi.com) | [Link](https://cj.ffzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | TV-魔都动漫 | [Link](https://caiji.moduapi.cc) | [Link](https://caiji.moduapi.cc/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 优质资源库1080zyk6.com高清 | - | [Link](https://api.yzzy-api.com/inc/ldg_api_all.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 大地资源网络 | - | [Link](https://dadiapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 小鸡资源 | - | [Link](https://api.xiaojizy.live/provide/vod) | 不匹配 | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 影视工厂 | - | [Link](https://cj.lziapi.com/api.php/provide/vod/) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 快车资源阿 | - | [Link](https://caiji.kuaichezy.org/api.php/provide) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 新浪资源阿 | - | [Link](https://api.xinlangapi.com/xinlangapi.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 杏吧资源 | - | [Link](https://xingba111.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 极速资源 | [Link](https://jszyapi.com) | [Link](https://jszyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 森林资源 | - | [Link](https://slapibf.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 红牛资源 | - | [Link](https://www.hongniuzy3.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 索尼-闪电资源 | - | [Link](https://xsd.sdzyapi.com/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 量子资源 | - | [Link](https://cj.lziapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 金鹰资源采集网 | - | [Link](https://jyzyapi.com/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 非凡影视new | [Link](http://ffzy5.tv) | [Link](https://api.ffzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 魔都资源 | - | [Link](https://www.mdzyapi.com/api.php/provide/vod) | ✅ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | 鸭鸭资源 | - | [Link](https://cj.yayazy.net/api.php/provide/vod) | ❌ | 27 | 0 | 100.0% | ✅✅✅✅✅✅✅ |
| ✅ | AV-淫水机资源 | [Link](https://www.xrbsp.com) | [Link](https://www.xrbsp.com/api/json.php) | ✅ | 26 | 1 | 96.3% | ✅✅✅✅✅✅✅ |
| ✅ | AV-玉兔资源 | [Link](https://apiyutu.com) | [Link](https://apiyutu.com/api.php/provide/vod) | ✅ | 26 | 1 | 96.3% | ✅✅✅✅✅✅✅ |
| ✅ | AV-白嫖资源 | [Link](https://www.kxgav.com) | [Link](https://www.kxgav.com/api/json.php) | ✅ | 26 | 1 | 96.3% | ✅✅✅✅✅✅✅ |
| ✅ | AV-美少女资源 | [Link](https://www.msnii.com) | [Link](https://www.msnii.com/api/json.php) | ✅ | 26 | 1 | 96.3% | ✅✅✅✅✅✅✅ |
| ✅ | AV-老色逼资源 | [Link](https://apilsbzy1.com) | [Link](https://apilsbzy1.com/api.php/provide/vod) | ✅ | 26 | 1 | 96.3% | ✅✅✅✅✅✅✅ |
| ✅ | AV-香奶儿资源 | [Link](https://www.gdlsp.com) | [Link](https://www.gdlsp.com/api/json.php) | ✅ | 26 | 1 | 96.3% | ✅✅✅✅✅✅✅ |
| ✅ | AV-黄AV资源 | [Link](https://www.pgxdy.com) | [Link](https://www.pgxdy.com/api/json.php) | ✅ | 26 | 1 | 96.3% | ✅✅✅✅✅✅✅ |
| ✅ | 黄色资源啊啊 | - | [Link](https://hsckzy888.com/api.php/provide/vod) | ✅ | 24 | 3 | 88.9% | ✅✅✅✅✅✅✅ |
| ✅ | AV-souav资源 | [Link](https://api.souavzy.vip) | [Link](https://api.souavzy.vip/api.php/provide/vod) | ❌ | 23 | 4 | 85.2% | ✅✅✅✅✅✅✅ |
| ✅ | 魔爪资源 | - | [Link](https://mozhuazy.com/api.php/provide/vod) | ❌ | 19 | 8 | 70.4% | ❌❌❌✅✅✅✅ |
| ✅ | 细胞采集黄色 | - | [Link](https://www.xxibaozyw.com/api.php/provide/vod) | ❌ | 13 | 14 | 48.1% | ❌❌❌✅✅✅✅ |
| 🚨 | 华为吧资源 | - | [Link](https://huawei8.live/api.php/provide/vod) | ❌ | 12 | 15 | 44.4% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-黑木耳 | [Link](https://json.heimuer.xyz) | [Link](https://json.heimuer.xyz/api.php/provide/vod) | ❌ | 4 | 23 | 14.8% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-黑木耳点播 | [Link](https://json02.heimuer.xyz) | [Link](https://json02.heimuer.xyz/api.php/provide/vod) | ❌ | 4 | 23 | 14.8% | ❌❌❌❌❌❌❌ |
| 🚨 | AV-AIvin | - | [Link](http://lbapiby.com/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | AV-百万资源 | [Link](https://api.bwzyz.com) | [Link](https://api.bwzyz.com/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | AV-色南国 | [Link](https://api.sexnguon.com) | [Link](https://api.sexnguon.com/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | AV-色猫资源 | [Link](https://api.maozyapi.com) | [Link](https://api.maozyapi.com/inc/apijson_vod.php) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-卧龙资源 | - | [Link](https://collect.wolongzy.cc/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-小猫咪资源 | [Link](https://zy.xmm.hk) | [Link](https://zy.xmm.hk/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-步步高资源 | - | [Link](https://api.yparse.com/api/json) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-百度云资源 | [Link](https://api.apibdzy.com) | [Link](https://api.apibdzy.com/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-豆瓣资源 | [Link](https://caiji.dbzy.tv) | [Link](https://caiji.dbzy.tv/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-豆瓣资源 | [Link](https://dbzy.tv) | [Link](https://dbzy.tv/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | TV-飘零资源 | [Link](https://p2100.net) | [Link](https://p2100.net/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 七七影视 | - | [Link](https://www.qiqidys.com/api.php/provide/vod/) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 快播资源网站 | - | [Link](https://gayapi.com/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 淘片资源 | - | [Link](https://taopianapi.com/cjapi/sda/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 爱短剧.cc | - | [Link](https://www.aiduanju.cc/) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 蜂巢片库 | - | [Link](https://api.fczy888.me/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 辣椒资源黄黄 | - | [Link](https://apilj.com/api.php/provide) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 金马资源网 | - | [Link](https://api.jmzy.com/api.php/provide/vod) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
| 🚨 | 饭团影视 | - | [Link](https://www.fantuan.tv/api.php/provide/vod/) | ❌ | 0 | 27 | 0.0% | ❌❌❌❌❌❌❌ |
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
