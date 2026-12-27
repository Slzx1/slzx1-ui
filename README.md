# slzx1-ui

面向 AI Agent 与日常项目复用的个人 React / Next.js 设计系统：

- **M3 动态取色**：提供 1 个种子色，通过 `@material/material-color-utilities`（HCT）自动生成亮/暗两套对比度达标的语义色板，并直接映射到 shadcn 变量名。
- **柔和友好视觉**：色调层级（Tonal Elevation）区分表面、更宽松的留白、36px 默认控件高度、语义圆角（`6px / 8px / 12px`）、浮层专属柔影。
- **shadcn 自定义 Registry（`@slzx1`）**：所有组件与动效原语可被任意项目通过 `npx shadcn add @slzx1/<name>` 直接拉取源码。
- **M3 × Motion 动效原语**：统一三档时长（`150 / 250 / 400ms`，退场 `0.7×`）、可打断弹簧与减弱动效降级。
- **Agent Skill**：`skills/ui-build/SKILL.md` 与 `references/overrides.md`，指导 AI 何时选用哪个组件以及必须遵守的规则。

## 本地运行

```bash
npm install
npm run dev
```

打开 Showcase 即可在页头实时切换种子色、M3 配色算法（Variant）与亮/暗色（快捷键 `D`）。

## 更换主题种子色（构建时）

```bash
npm run theme -- --seed "#0F766E" --variant tonal-spot
```

会同步更新 `theme.config.json`、`app/theme.css` 与 `registry/theme.generated.json`。

## 构建 Registry 与静态站

```bash
npm run registry:build   # 生成 public/r/*.json
npm run build            # 静态导出到 out/（含 out/r/*.json）
```

## 在其他 Next.js 项目中使用 `@slzx1`

在目标项目的 `components.json` 中添加：

```json
{
  "registries": {
    "@slzx1": "https://slzx1.github.io/slzx1-ui/r/{name}.json"
  }
}
```

然后按需安装：

```bash
npx shadcn@latest add @slzx1/theme @slzx1/providers
npx shadcn@latest add @slzx1/button @slzx1/card @slzx1/input @slzx1/dialog
npx shadcn@latest add @slzx1/motion
```
