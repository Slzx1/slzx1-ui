# slzx1-ui · 个人覆写清单（Overrides）

> 冲突优先级：**本清单** > `@slzx1` Registry 源码 > 视觉基底（柔和友好）> Polaris（组件选择与文案）> M3（动效分类与动态取色）。
> 每条规则都写为可检查条款。

## 1. 配色与表面（M3 动态取色 → shadcn 语义变量）

| 项 | 默认（shadcn Nova / Geist） | `@slzx1` 规则 | 理由 |
|---|---|---|---|
| 色板来源 | 固定中性灰 + 手调 OKLCH | 单一种子色经 `@material/material-color-utilities`（HCT，`tonal-spot`）自动推导亮/暗全套变量 | 改一处种子色管全站，对比度由算法兜底 |
| 页面与卡片区分 | 同白底 + 细灰框/阴影 | 亮色页底 `surface-container-low`、卡片 `surface-container-lowest`（白）；暗色卡片逐级抬亮 | 柔和友好风格：用色调层级代替重边框与硬阴影 |
| 边框 | `outlineVariant` 偏明显 | 普通分割线用 `border`（`surface-container-highest`），仅表单输入框保留 `input`（`outlineVariant`） | 减少视觉噪音，同时保持可输入暗示 |
| 状态色 | 仅 `destructive` | 补充 `success` / `warning` / `info` 及对应 `*-container`，并向种子色 `harmonize` | 状态徽章、Toast 图标与主色系和谐统一 |
| Tooltip 配色 | `bg-foreground` | 使用 M3 `bg-inverse-surface text-inverse-foreground`，不带尖角箭头 | 视觉更轻、暗色下对比更稳 |

## 2. 尺寸、圆角与留白

| 项 | 默认（shadcn Nova） | `@slzx1` 规则 | 理由 |
|---|---|---|---|
| 控件默认高度 | `h-8`（32px） | 默认 `h-9`（36px）；`xs: 28px / sm: 32px / lg: 40px` | 柔和友好、易于点击，适合通用 Web 工具 |
| 语义圆角 | `rounded-lg` / 任意 `calc()` | 强制语义圆角：`rounded-control`（6px）/ `rounded-card`（8px）/ `rounded-overlay`（12px）/ `rounded-full` | 层级越高越圆，消灭魔法像素值 |
| 卡片与弹层内边距 | 卡片 16px，Dialog 16px | 卡片默认 20px（`sm` 16px），Dialog / Sheet 24px | 更多留白、呼吸感更好 |
| 阴影 | 卡片和浮层混用 `shadow-md` | 阴影只给浮层：`shadow-raised`（激活滑块/开关）、`shadow-overlay`（菜单/Popover/Toast）、`shadow-modal`（Dialog/Sheet）；卡片禁止加阴影 | 清晰区分“平面分组”与“浮动层” |

## 3. 组件行为与交互

| 项 | 默认（shadcn） | `@slzx1` 规则 | 理由 |
|---|---|---|---|
| 按钮加载态 | 业务代码手写 Spinner | `Button` 内置 `loading` 属性：自动展示 `<Spinner />`、禁用点击、设 `aria-busy="true"` | 防止重复提交，交互一致 |
| 按钮层级 | 仅 `default / secondary / outline / ghost / destructive` | 新增 `tonal`（M3 柔和主色）和 `destructive-soft`；**每个局部操作区最多 1 个 `default`（Primary）按钮** | 清晰主次，避免满屏实心按钮 |
| 危险操作 | 红色按钮直接触发 | 不可逆操作用 `Dialog` 二次确认（实心 `destructive` 在右）；可逆操作直接执行 + 带「撤销」按钮的 Toast | 防误操作且不打断流畅度 |
| Dialog / Sheet 按钮顺序 | 未约定 | 取消/次操作在左，主操作/确认在右（移动端堆叠时主操作在上） | 符合桌面端阅读终结动线 |
| Select 弹层定位 | `position="item-aligned"` | 默认 `position="popper"` + `sideOffset={6}` | 列表位置可预测，不遮挡触发器 |
| Tooltip 延迟 | `delayDuration={0}` | 全局默认 `300ms` | 鼠标路过不闪烁 |
| 任意值禁用 | 允许 `p-[13px]`、`#hex` | 业务与组件禁止任意像素/色值，只能用 `globals.css` 声明的语义 Token | 保证主题切换和全局调整一次生效 |

## 4. 动效（M3 分类 × Motion）

| 项 | 默认 | `@slzx1` 规则 | 理由 |
|---|---|---|---|
| 三档时长 | 散落 `duration-100/200/300` | 仅用 `fast`（150ms）/ `base`（250ms）/ `slow`（400ms）；退场 = 进场 × `0.7` | 节奏统一，退场干净利落 |
| 弹簧 vs 缓动 | 混用 | 位移/尺寸/布局用 `springs.*`（`visualDuration` 绑定三档时长）；透明度/颜色用 `fades.*`（M3 缓动）；hover/focus 直接用 CSS `duration-fast` | 弹簧解决中途打断折返，不滥用 JS 动效 |
| 高度展开收起 | 弹性过冲 | 必须用 `springs.*Flat`（`bounce: 0`），避免下方内容抖动 | 克制、不晕眩 |
| 减弱动效 | 各自处理 | 根部挂载 `<MotionProvider>`（`reducedMotion="user"`）+ CSS `@media (prefers-reduced-motion: reduce)`，保留淡入淡出、关闭位移缩放 | 无障碍硬要求 |

## 5. 必查三态

| 场景 | 规则 |
|---|---|
| 加载中 | 按钮用 `loading`；区块用近似真实布局的 `<Skeleton />`，避免纯白屏或满屏转圈 |
| 空数据 | 使用 `<Empty>`：说明当前为何为空 + 给出 1 个明确的下一步主操作 |
| 失败报错 | 表单项用 `aria-invalid` + `<FieldError>`；区块加载失败给出友好原因 +「重试」按钮 |
