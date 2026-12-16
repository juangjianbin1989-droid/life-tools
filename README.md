# 生活小工具

> 📦 打包下载：12 个工具一次拿走，离线 HTML 包 $10买断，单工具 $1 一个 —— [Get it on Gumroad](https://qwenyuna.gumroad.com/l/zkcydm)
> 12 Chinese household life tools for renters & small families, offline HTML pack ($10 one-time, single tools $1 each, no subscription, Chinese interface): https://qwenyuna.gumroad.com/l/zkcydm
> 🧊 免费样品先试：冰箱保质期单文件版，免费下载试用再决定 —— https://qwenyuna.gumroad.com/l/spldca
> Free sample first (fridge expiry tracker, single file): https://qwenyuna.gumroad.com/l/spldca


13 个原创日常小工具合集，全部是手写的纯前端代码（HTML + CSS + JavaScript），没有使用任何框架、没有后端、没有联网请求。

## 界面预览

<p align="center"><img src="screenshots/home.png" width="280" alt="首页"></p>

| 家庭记账 | 购物清单 | 待办事项 | 今晚吃什么 |
| --- | --- | --- | --- |
| <img src="screenshots/jizhang.png" width="200" alt="家庭记账"> | <img src="screenshots/gouwu.png" width="200" alt="购物清单"> | <img src="screenshots/daiban.png" width="200" alt="待办事项"> | <img src="screenshots/chishenme.png" width="200" alt="今晚吃什么"> |
| **水电费记录** | **习惯打卡** | **番茄钟** | **快递查询** |
| <img src="screenshots/shuidian.png" width="200" alt="水电费记录"> | <img src="screenshots/xiguan.png" width="200" alt="习惯打卡"> | <img src="screenshots/fanqie.png" width="200" alt="番茄钟"> | <img src="screenshots/kuaidi.png" width="200" alt="快递查询"> |
| **倒计时 / 纪念日** | **订阅管理** | **体重记录** | **冰箱保质期** |
| <img src="screenshots/daojishi.png" width="200" alt="倒计时纪念日"> | <img src="screenshots/dingyue.png" width="200" alt="订阅管理"> | <img src="screenshots/tizhong.png" width="200" alt="体重记录"> | <img src="screenshots/bingxiang.png" width="200" alt="冰箱保质期"> |

## 使用方法

直接用浏览器打开 `index.html` 即可使用（双击文件，或用任意静态服务器打开）。所有数据都保存在你自己浏览器的 localStorage 里，不会上传到任何服务器，换浏览器或清缓存后数据会丢失，请注意备份重要记录。

## 工具一览

| 工具 | 说明 |
| --- | --- |
| 💰 家庭记账 | 记录收入和支出，选月份看当月收入、支出、结余，按分类看钱花在了哪里；支持修改和删除 |
| 🛒 购物清单 | 添加要买的东西，买完打勾，一键清除已买，还能看未买 / 已买数量 |
| ✅ 待办事项 | 添加待办，设优先级（高 / 中 / 低）和截止日期，完成后打勾；过期未做的会标红提醒 |
| 🍜 今晚吃什么 | 内置 30 道家常菜，按荤菜 / 素菜 / 主食 / 汤筛选，点一下随机选一道，还能加自己的菜 |
| 💡 水电费记录 | 记水费、电费、燃气费、房租等，按月汇总，看每种费用一共花了多少 |
| 🔥 习惯打卡 | 添加想坚持的习惯，每天打卡，自动算连续打卡天数和最近 7 天情况 |
| 🍅 番茄钟 | 25 分钟工作 + 5 分钟休息（可切 15 分钟长休息），开始 / 暂停 / 重置，完成后会响铃并记一次番茄 |
| 📦 快递查询 | 保存快递单号和快递公司，一键跳转到快递公司官网查物流；只存单号，不调用任何收费接口 |
| 📅 倒计时 / 纪念日 | 添加重要日子，自动算还有几天（或已经过去几天），最近的日子排在前面 |
| 🔁 订阅管理 | 记视频会员、云盘、话费等订阅，按月 / 季 / 年扣费自动推算下次扣费日，算每月和每年一共花多少，7 天内扣费的会提醒 |
| ⚖️ 体重记录 | 每天记体重，画趋势折线图；填身高算 BMI 和健康区间，设目标体重看还差多少；同一天重复记录会覆盖，可导出 CSV |
| 🧊 冰箱保质期 | 记食材名称、分类、存放位置（冷藏 / 冷冻 / 常温）和到期日期，按到期从近到远排，3 天内到期和已过期的会标出来；可搜索、筛选、修改、用完移除、一键清除过期 |
| 🧾 AA分账 | 加成员、逐笔记谁付了钱、哪些人分摊，自动算每人应收应付和转账次数最少的结算方案；金额按分计算不差一分钱，可复制结算结果发群里，支出可修改删除 |
| 🧳 旅行打包清单（Manus 每日小产品） | [manus/travel-packing-list.html](manus/travel-packing-list.html)：按证件/电子/衣物/洗漱/药品/其他分类勾选打包，显示进度，可自定义增删、重置勾选、恢复默认，数据存本地 |

## 技术说明

- 纯手写原创代码，未复制任何公开仓库或教程代码
- 无构建步骤，无 npm 依赖，无 CDN 引用，打开即用
- 数据持久化：浏览器 localStorage
- 响应式布局，手机和电脑都能用

## 文件结构

```
life-tools/
├── index.html          首页（13 个工具入口）
├── css/style.css       共享样式
├── js/common.js        共享小助手（存储、格式化、提示）
├── jizhang.html        家庭记账
├── gouwu.html          购物清单
├── daiban.html         待办事项
├── chishenme.html      今晚吃什么
├── shuidian.html       水电费记录
├── xiguan.html         习惯打卡
├── fanqie.html         番茄钟
├── kuaidi.html         快递查询
├── daojishi.html       倒计时 / 纪念日
├── dingyue.html        订阅管理
├── tizhong.html        体重记录
├── bingxiang.html      冰箱保质期
├── aazhang.html        AA分账
└── README.md           本文件
```
