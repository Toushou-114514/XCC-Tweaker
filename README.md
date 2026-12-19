<h1 align="center">XCC Tweaker</h1>

<p align="center">XCC多功能插件 —— 为 XMUER Coding Community (XCC) 提供界面与体验优化</p>

---

## 介绍插件

XCC Tweaker 是一个针对 [XMUER Coding Community (XCC)](https://coding.xmuer.online/) 的油猴（UserScript）插件。  
它不会修改网站数据，只优化你浏览器中的界面与交互，例如：


插件内置开关：可在右下角悬浮窗的「界面UI」中启用或关闭各项功能。

## 安装

1. 安装用户脚本管理器（任选其一）：
   - [Tampermonkey](https://www.tampermonkey.net/)
   - [ScriptCat](https://scriptcat.org/)
2. 下载或复制本仓库中的 [`XCC Tweaker.user.js`](./XCC%20Tweaker.user.js) 文件。

    或者 [点我一键安装 XMW++](https://raw.githubusercontent.com/Toushou-114514/XCC-Tweaker/toushou/XCC_Tweaker.user.js)
3. 在脚本管理器中选择「新建脚本」，将文件内容粘贴进去并保存；或直接把 `.user.js` 文件拖进脚本管理器安装。
4. 打开 <https://coding.xmuer.online/>，插件会自动生效。



## 插件功能

| 功能 | 说明 |
| --- | --- |
| UI 重写 | 全站界面按 Material Design 3 规范重新设计 |
| 首页分栏 | 卡片分为「作品推荐」「用户推荐」「帖子」「工作室」四栏，每栏最多 8 张，支持「换一换」 |
| 详情页排版 | 左栏：标题 → 作者 → 作品 → 点赞收藏行 → 讨论区；右栏：作品说明 → 操作说明 → 更新日志 → 许可证 → 源码 → Fork 树 → 翻开下一作 |
| 讨论区优化 | 回复按时间排序并按回复链嵌套缩进 |
| 搜索页 | 搜索框居中 |
| 顶栏优化 | 搜索改为放大镜跳转 `/search`；主题图标重写；通知图标改为铃铛 |
| 悬浮工具箱 | 可拖动、位置记忆、自动避让播放器 |

## 关于

- 作者：Toushou（[@Toushou-114514](https://github.com/Toushou-114514)）
- 仓库：[XCC-Tweaker](https://github.com/Toushou-114514/XCC-Tweaker)
- 当前版本：0.1.0
- 许可证：MIT（详见 [`LICENSE`](./LICENSE)）