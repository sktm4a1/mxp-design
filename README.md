# MXP-Design

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Commitizen friendly](https://img.shields.io/badge/commitizen-friendly-brightgreen.svg)](http://commitizen.github.io/cz-cli/)

MXP-Design 是一个面向 React 项目的 UI 组件库，包含常用按钮、图标、输入框、菜单以及虚拟列表等组件，并提供 Storybook 示例和本地演示页面。

> 项目仍处于持续完善阶段，API 和组件行为可能会调整。

## 特性

- 基于 React 17 与 TypeScript
- 提供 Button、Icon、Input、Menu、Transition、VirtualList 等组件
- 使用 SCSS 编写主题和组件样式
- 集成 Storybook 7，便于组件开发与预览
- 使用 Jest 与 Testing Library 编写组件测试

## 技术栈

- React 17
- TypeScript
- SCSS / Dart Sass
- Create React App 5
- Storybook 7
- Jest / Testing Library

## 环境要求

- Node.js 18 或更高版本（推荐使用长期支持版本）
- pnpm 8

## 快速开始

克隆仓库：

```bash
git clone git@github.com:sktm4a1/mxp-design.git
cd mxp-design
```

安装依赖：

```bash
pnpm install
```

启动本地开发环境：

```bash
pnpm start
```

启动后在浏览器访问 `http://localhost:3000`。

启动 Storybook：

```bash
pnpm storybook
```

启动后默认访问 `http://localhost:6006`。

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm start` | 启动本地开发服务器 |
| `pnpm test` | 启动交互式测试 |
| `pnpm test -- --watchAll=false --runInBand` | 单次运行全部测试 |
| `pnpm build` | 构建 TypeScript 和 SCSS 发布产物 |
| `pnpm storybook` | 启动 Storybook 开发服务器 |
| `pnpm build-storybook` | 构建静态 Storybook |

## 项目结构

```text
src/
├── components/       # UI 组件及组件测试、样式和 Storybook 示例
│   ├── Button/
│   ├── Icon/
│   ├── Input/
│   ├── Menu/
│   ├── Transition/
│   └── VirtualList/
├── styles/           # 全局样式、变量和混入
├── stories/          # 项目级故事
├── App.tsx           # 本地演示页面
└── index.tsx         # 应用入口
```

## 构建产物

执行 `pnpm build` 后，会在 `dist/` 目录生成：

- `dist/index.js`：组件 JavaScript 产物
- `dist/index.d.ts`：TypeScript 声明入口
- `dist/index.css`：编译后的组件样式

`package.json` 中声明的包入口和发布文件以 `dist/` 为准。

## 测试

运行全部测试：

```bash
pnpm test -- --watchAll=false --runInBand
```

测试文件位于组件目录中，命名通常为 `*.test.tsx`。

## 开发说明

- 项目使用 pnpm 管理依赖，请尽量不要混用 npm、pnpm 和 yarn 生成多套锁文件。
- 样式编译使用 Dart Sass，不再使用已停止维护的 `node-sass`。
- 提交前会通过 Husky 执行仓库配置的 Git 钩子。若钩子没有执行，可检查钩子文件权限：

```bash
chmod +x .husky/pre-commit
```

- 部分旧版依赖和样式写法可能产生弃用警告；只要构建成功，这些警告通常不影响当前功能，但后续升级依赖时应逐步清理。

## 参与贡献

欢迎通过 Issue 或 Pull Request 参与贡献。提交前建议：

1. Fork 本仓库并创建功能分支。
2. 保持改动集中、命名清晰，并补充必要测试或文档。
3. 确保测试和构建可以通过。
4. 提交清晰的变更说明。

提交规范可参考 Commitizen；仓库已配置对应友好提示。

## 许可证

本项目采用 [MIT License](https://opensource.org/licenses/MIT)。
