# WPW Personal Homepage

一个无需构建工具、可直接部署到 GitHub Pages 的响应式个人主页。

## 页面特性

- 响应式设计，支持桌面、平板和手机
- 浅色 / 深色主题，并记忆用户选择
- 移动端折叠菜单和滚动渐显效果
- 基础 SEO、Open Graph 与无障碍支持
- 纯 HTML、CSS、JavaScript，不依赖第三方 CDN

## 修改个人资料

主要内容都在 `index.html`：

1. 全局搜索 `WPW`，替换为你的姓名或昵称
2. 全局搜索 `wpw17`，替换为你的 GitHub 用户名
3. 修改首页介绍、“关于我”和“我关注的方向”
4. 在“精选项目”区域替换项目名称、介绍和链接
5. 用自己的照片替换 `assets/images/avatar.jpg`
6. 修改 `_config.yml` 中的网站标题和地址

样式位于 `assets/css/index.css`，交互脚本位于 `assets/js/index.js`。

## 发布到 GitHub Pages

当前仓库属于 GitHub 用户 `wpw17`，但仓库名是 `wupw.github.io`。你可以选择：

- 保持当前仓库名：发布地址为 `https://wpw17.github.io/wupw.github.io/`
- 将仓库重命名为 `wpw17.github.io`（推荐）：发布地址为 `https://wpw17.github.io/`

如果重命名为 `wpw17.github.io`，请同时删除 `_config.yml` 中的 `baseurl` 配置。


如果 GitHub Pages 尚未开启，请打开 **Settings → Pages**，在 **Build and deployment** 中选择 **Deploy from a branch**，再选择默认分支和 `/(root)`。保存并等待数分钟即可。
