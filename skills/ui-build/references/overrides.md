# slzx1-ui · 个人覆写清单（Overrides）

> 最高原则：**前端设计的目的，是用视觉向用户表达信息**（视觉理解 → 操作 → 动效过渡展现变化 → 结果呈现）。
> 两条红线：① 禁止用解释性文字代替视觉表达为设计找补；② 禁止不明确目的、用多个冗余方式实现同一功能。
> 借 Google 的 **HCT 色彩数学** 与 **M3 动效分类**，**不借** Material You 的粉彩扁平外观。

## 1. 配色策略（HCT 算法 × 干净中性画布）

| 项 | 默认（shadcn / M3 Tonal Spot） | `@slzx1` 规则 | 理由 |
|---|---|---|---|
| 中性画布 | M3 会给白底染粉紫/灰蓝 | 默认 `variant="crisp"`：中性画布与边框保持纯中性（chroma = 0），亮 `#f6f6f6` / 暗 `#131313` | 去掉谷歌粉彩感，衬托 2.5D 顶光层次与任何种子主色 |
| 主色保真 | M3 Tonal Spot 会压灰主色 | 保留种子色鲜明彩度，并自动生成 `primary-top / primary / primary-bottom` 三个微渐变色阶（WCAG AA 对比度兜底） | 通透有质感，为顶光微立体按钮提供光源色阶 |
| 状态色 | 仅 `destructive` | 补充 `success / warning / info / destructive` 及柔和 `*-container`，用 `Blend.harmonize` 向种子色微调 | 语义清晰且与任意种子色协调 |

## 2. 类 2.5D 顶光纵深体系（Z-Axis Affordance）

| 层级 | Token / 样式 | 适用元素 | 视觉表达的含义 |
|---|---|---|---|
| **Z -1（凹槽）** | `shadow-well`（顶部内阴影 + 底部微反光） | `Input`、`Textarea`、`TabsList` 轨道、`Switch` 轨道、`Card variant="recessed"`、`Empty` | “这里可以输入、放入或滑动” |
| **Z 0（画布）** | `bg-background` | 页面背景 | 退后的中性舞台 |
| **Z +1（抬升卡片）** | `shadow-card`（顶部 1px 高光 + 接触影 + 柔环境影） | `Card` | 清晰内容分组 |
| **Z +2（实体控件）** | `bg-tactile-primary` + `shadow-primary` / `bg-tactile-surface` + `shadow-raised`；按下 `translate-y-px` + `shadow-pressed` | `Button`、`SelectTrigger`、`Switch` 滑块、激活 `TabsTrigger`、`Kbd` | “这里可以按下去”，提供物理回弹感 |
| **Z +3（浮层）** | `shadow-overlay` / `shadow-modal` + 顶部边缘高光 | `Popover`、`DropdownMenu`、`SelectContent`、`Dialog`、`Sheet`、`Toaster` | 悬浮于主流程之上的临时上下文 |

## 3. 形状、尺寸与去谷歌化细节

| 项 | 默认（shadcn / M3） | `@slzx1` 规则 | 理由 |
|---|---|---|---|
| 控件默认高度 | `h-8`（32px） | 默认 `h-9`（36px）；`xs 28 / sm 32 / lg 40` | 通用工具软件最佳触控与阅读比例 |
| 语义圆角 | 任意 `calc()` 或全圆胶囊 | `rounded-control`（6px）/ `rounded-card`（8px）/ `rounded-overlay`（12px）/ `rounded-full`（仅开关与头像） | 层级越高越圆，消灭魔法像素值 |
| Badge 造型 | 粉彩全圆胶囊 | `rounded-control`（6px）+ 语义细边框 | 克制精致，去掉 Material You 胶囊感 |
| Tooltip | 带尖角箭头、`bg-foreground` | 无箭头、`bg-inverse-surface`、全局 300ms 延迟 | 轻盈克制、鼠标路过不闪烁 |
| Select vs Input | 外观几乎一致 | `Input` 内凹（可输入），`SelectTrigger` 抬升（可点选） | 靠纵深一眼区分“填”与“选”，无需文字提示 |

## 4. 交互与防误操作

| 项 | 规则 |
|---|---|
| 按钮层级 | 每个局部区域最多 1 个 Primary（`default`）；Dialog / Sheet 内取消在左、主操作在右 |
| 按钮加载态 | 使用 `Button loading`，自动展示 `<Spinner />`、禁用点击、设 `aria-busy="true"` |
| 危险操作 | 不可逆操作用 `Dialog` 二次确认（`destructive`）；可逆操作立即执行 + 带「撤销」的 Toast |
| 唯一入口原则 | 同一作用域内同一意图只保留一个明确入口，禁止重复摆设同类控件 |
| 克制文案原则 | 能用视觉纵深、图标、颜色和状态表达清楚的信息，不加补充说明文字 |

## 5. 动效（M3 分类 × Motion）

| 项 | 规则 |
|---|---|
| 三档时长 | 仅用 `fast`（150ms）/ `base`（250ms）/ `slow`（400ms）；退场 = 进场 × `0.7` |
| 物理 vs 缓动 | 位移/尺寸/布局用 `springs.*`（可中途打断折返）；透明度/颜色用 `fades.*`（M3 缓动）；hover/按下用 CSS `duration-fast` |
| 高度展开 | 必须用 `springs.*Flat`（`bounce: 0`），避免下方内容抖动 |
| 减弱动效 | 根部 `<MotionProvider>`（`reducedMotion="user"`）+ CSS 媒体查询，保留淡入淡出、关闭位移缩放 |

## 6. 必查三态

- **Loading**：按钮用 `loading`，区块用近似布局的 `<Skeleton />`。
- **Empty**：`<Empty>`（凹槽容器 + 抬升图标 + 1 个明确主操作）。
- **Error**：表单项 `aria-invalid` + `<FieldError>`；区块失败给简短原因 +「重试」。
