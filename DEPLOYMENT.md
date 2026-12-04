# 用 Cloudflare Pages 和 GitHub 部署本项目

部署前，将本项目代码放到你有管理权限的 GitHub 仓库。可以 Fork 一份，也可以从本地推送到你创建的仓库。Cloudflare Pages 会从所选仓库构建网站，推送到生产分支后自动更新。本项目已启用 Next.js 静态导出，构建产物在 `out/`。 [Cloudflare 的 Next.js 静态部署指南](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)

## 1. 连接 GitHub 仓库

1. 登录 Cloudflare，进入 **Workers & Pages**，点击 **Create application**。在 **Pages** 区域选择 **Get started** 或 **Continue to Pages**。 [Cloudflare 控制台](https://dash.cloudflare.com/)
2. 选择 **Import an existing Git repository**，连接自己的 GitHub 账号。
3. GitHub 提示安装 **Cloudflare Workers & Pages** 应用时，选择目标仓库所在的账号或组织。选择 **Only select repositories**，勾选你要部署的仓库并完成授权。 [GitHub 应用安装和授权](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/#install-and-authorize-the-app)
4. 回到 Cloudflare，选中刚授权的仓库，点击 **Begin setup**。

## 2. 填写构建设置并部署

| 设置 | 本项目的值 |
| --- | --- |
| Project name（项目名） | 自定义，例如 `my-game-site`，以后台实际分配的项目名为准 |
| Production branch（生产分支） | 选择实际用于上线的分支，例如 `main` |
| Framework preset（框架预设） | `Next.js (Static HTML Export)` |
| Build command（构建命令） | `npm run build` |
| Build output directory（输出目录） | `out` |
| Root directory（根目录） | 项目在仓库根目录时留空，在子目录时填写包含 `package.json` 的项目目录 |
| Environment variable（构建环境变量） | `NODE_VERSION` = `22.22.1`，与本项目验证过的 Node.js 版本一致 |

构建设置中如果没有环境变量输入区，可在项目创建后到 **Settings → Variables and Secrets** 添加 `NODE_VERSION`，再重新部署。 [构建设置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [构建环境版本](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions)

点击 **Save and Deploy**。在项目的 **Deployments** 中查看构建日志。部署成功后，打开后台显示的 `*.pages.dev` 地址，检查首页、`/en/` 英文页、语言切换、游戏封面和首屏视频。

## 3. 绑定正式域名

1. 要使用自己的根域名（例如 `example.com`），先将它添加到创建 Pages 项目的同一个 Cloudflare 账号。首次接入时，核对导入的 DNS 记录，再到域名注册商后台更换为 Cloudflare 分配的两条名称服务器。域名在 Cloudflare 显示 **Active** 后继续。 [Cloudflare 域名接入步骤](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
2. 打开 Pages 项目的 **Custom domains → Set up a custom domain**，输入你的域名。按页面提示确认 DNS 记录，等域名验证和 HTTPS 生效后，用 HTTPS 访问自己的域名。
3. 需要 `www` 子域名时，在同一个项目里添加对应地址，例如 `www.example.com`。Cloudflare 托管 DNS 时会提示创建记录。DNS 由其他服务商托管时，先在 Pages 绑定该子域名，再在 DNS 服务商后台添加指向项目 `*.pages.dev` 地址的 `www` CNAME。 [Pages 自定义域名指南](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## 4. 发布后续更新

在项目中提交改动，然后推送到 Pages 设置的生产分支。下面以修改首页简介、使用 `origin` 远端和 `main` 分支为例。按你的仓库设置替换远端名和分支名。

```powershell
git add -- data/site-copy.ts
git commit -m "更新首页简介"
git push origin main
```

在 Pages 的 **Deployments** 查看对应的提交和构建结果。需要恢复上一版时，找到之前成功的生产部署，在该条目的操作菜单中选择 **Rollback to this deployment**。 [GitHub 自动部署](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) · [回滚部署](https://developers.cloudflare.com/pages/configuration/rollbacks/)

## 视频和静态文件

首页 MP4 位于 `public/videos/infinite-loop-backrooms-trailer.mp4`，构建时会复制到 `out/videos/`。当前网页视频为 **21.43 MB（约 20.4 MiB）**，在 Cloudflare Pages 的 **25 MiB 单文件上限**以内。以后替换视频时，发布前检查文件大小。本地原始素材放在已被 Git 忽略的 `media-source/`。 [Cloudflare Pages 文件大小限制](https://developers.cloudflare.com/pages/platform/limits/#file-size)

需要在本地排查构建时，用 Node.js 22 在仓库根目录运行以下命令。构建成功后确认 `out/index.html`、`out/en/index.html` 和 `out/videos/infinite-loop-backrooms-trailer.mp4` 都已生成。

```powershell
npm ci
npm run build
```
