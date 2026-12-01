# CI/CD 实验工程

仓库：`https://github.com/yzzssga/test.git`

## 目录结构

- `dist/index.html`：实验一的手写静态网页，由 `deploy-pages.yml` 校验并发布到 `gh-pages`。
- `.github/workflows/deploy-pages.yml`：静态网页检查与 GitHub Pages 自动部署。
- `.github/workflows/ci.yml`：实验三前后端 CI（`lint → test → build`）。
- `.github/workflows/deploy-ecs.yml`：实验四 ECS 部署模板，需自行配置服务器与 Secrets 后手动触发。
- `apps/frontend`：React + Vite + TypeScript 前端，Vitest 组件测试。
- `apps/backend`：Node.js + Express + TypeScript 后端，node:test + supertest 接口测试。
- `ecs/`：systemd 与 Nginx 配置文件模板。

## 本地验证

```bash
cd apps/frontend && npm ci && npm run lint && npm test && npm run build
cd ../backend  && npm ci && npm run lint && npm test && npm run build
```

## Pages 配置

仓库 Settings → Pages → Build and deployment：
- Source：`Deploy from a branch`
- Branch：`gh-pages` / `/(root)`

访问地址：`https://yzzssga.github.io/test/`

## ECS 部署前置条件（实验四模板）

在仓库 Settings → Secrets and variables → Actions 中配置：
`ECS_HOST`、`ECS_USER`、`ECS_SSH_PRIVATE_KEY`、`ECS_SSH_KNOWN_HOSTS`。

服务器需安装 Nginx、rsync、Node.js 22，创建 `deploy` 用户与 `/srv/cicd-demo/releases` 目录，
并放置 `ecs/cicd-demo.service`、`ecs/cicd-demo.nginx`。私钥不得提交到仓库。
