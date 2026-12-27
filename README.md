# slzx1-ui

面向 AI Agent 与日常项目复用的个人 React / Next.js 设计系统。

> **核心理念**：前端设计的目的，是用视觉向用户表达信息——遵循「**视觉理解 → 用户操作 → 动效过渡展现变化 → 结果呈现**」四步表达闭环；拒绝用补充性文字为设计找补，拒绝用多个冗余方式实现同一功能。

## 核心特性

- **精致微立体 2.5D（顶光 5 层纵深）**：凹槽输入（`Z -1`）、干净画布（`Z 0`）、抬升卡片（`Z +1`）、可下陷实体控件（`Z +2`）、浮层（`Z +3`）——靠光影与纵深直接传递“可点 / 可输入 / 已激活”。
- **HCT 动态取色（借算法，不借外观）**：基于 `@material/material-color-utilities`，提供 1 个种子色自动生成亮/暗对比度达标的鲜明主色与协调状态色，同时保持干净纯中性画布（默认 `crisp`，也支持切换各种 M3 变体）。
- **`@slzx1` shadcn 自定义 Registry**：所有组件、主题与动效原语通过 `npx shadcn@latest add @slzx1/<name>` 直接安装源码。
- **M3 × Motion 动效原语**：三档时长（`150 / 250 / 400ms`，退场 `0.7×`）、可打断弹簧与 `prefers-reduced-motion` 自动降级。
- **Agent Skill**：[skills/ui-build/SKILL.md](skills/ui-build/SKILL.md) 与 [overrides.md](skills/ui-build/references/overrides.md)。

## 本地运行

```bash
npm install
npm run dev
```

## 更换主题种子色（构建时）

```bash
npm run theme -- --seed "#0F766E" --variant crisp
```

## 构建 Registry 与静态站

```bash
npm run registry:build   # 生成 public/r/*.json
npm run build            # 静态导出到 out/
```

## 在其他 Next.js 项目中使用 `@slzx1`

在目标项目的 `components.json` 中配置：

```json
{
  "registries": {
    "@slzx1": "https://slzx1.github.io/slzx1-ui/r/{name}.json"
  }
}
```

按需安装：

```bash
npx shadcn@latest add @slzx1/theme @slzx1/providers
npx shadcn@latest add @slzx1/button @slzx1/card @slzx1/input @slzx1/dialog
npx shadcn@latest add @slzx1/motion
```
