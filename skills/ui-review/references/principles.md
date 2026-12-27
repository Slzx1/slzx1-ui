# slzx1-ui · 设计哲学与工程原则手册（Principles）

> 本文把经典认知理论与现代前端工程实践，全部锚定到 **「视觉理解 → 用户操作 → 动效过渡展现变化 → 结果呈现」** 四步闭环与两条反模式上。写界面与做 UI 审查时直接按条对照。

---

## 一、第一步：用户视觉理解（一眼看懂，不靠字猜）

### 1. Don Norman《设计心理学》— 可供性、意符与自然映射
- **可供性（Affordance）× Z 轴光影**：不用文字写“可输入 / 可点击”，直接用纵深表达：
  - 凹槽（`Z -1`，`shadow-well`）= 可输入、可放入、可滑动（`Input`、`Textarea`、`TabsList` 轨道）。
  - 抬升帽（`Z +2`，顶光 + `shadow-raised` / `shadow-primary`）= 可按下（`Button`、`SelectTrigger`、`Switch` 滑块）。
  - 禁用态去掉立体阴影并降透明度，视觉上立刻“按不下去”。
- **意符（Signifier）**：图标、箭头、快捷键键帽（`<Kbd>`）、光标形态必须诚实反映真实行为——不可点的卡片绝不加 `cursor-pointer` 或 hover 抬升。
- **自然映射（Mapping）**：控件紧挨它改变的对象。行内删除放在对应行尾，弹窗确认按钮在底部最右，筛选条件紧贴列表顶部。

### 2. 格式塔心理学（Gestalt Principles）— 排版即语法
- **接近性（Proximity）优先于分割线**：同组元素用紧密间距（`gap-1.5` / `gap-2`），不同组用明显留白（`gap-5` / `gap-6`）。能靠间距分清的，**不画 `<Separator />`**。
- **共同区域（Common Region）**：用 1 层 `<Card>` 框住同一业务块；**禁止卡片套卡片套卡片**（最多 1 层抬升卡片 + 内部局部凹槽 `shadow-well`）。
- **相似性（Similarity）**：同一层级的动作保持同尺寸、同变体；如果两个按钮长得不同，用户会预期它们权重不同。

### 3.《Refactoring UI》— 靠层级，不靠边框与大字
- **三维拉层级**：信息主次由 **字重 + 颜色对比度 + 尺寸** 共同决定，不要只靠把标题越做越大。
  - 标签弱于数值：指标名称 `text-xs text-muted-foreground`，核心数值 `text-2xl/3xl font-semibold tabular-nums`。
- **同心圆角（Concentric Radii，Rauno / Apple）**：外容器圆角 = 内容器圆角 + 内边距。例如 `DropdownMenuContent` 外层 `rounded-overlay`（12px）+ `p-1.5`（6px）+ 内部项 `rounded-control`（6px），内外弧线自然贴合。

---

## 二、第二步：用户操作（顺手、克制、不误触）

### 4. Laws of UX — 菲茨、席克与多尔蒂
- **菲茨定律（Fitts's Law）**：
  - 默认控件高度 `36px`（`h-9`），重要操作足够大且靠近当前视线。
  - 视觉偏小的控件（`Checkbox`、`Switch`、`icon-xs`）必须用透明伪元素扩展点击热区（如 `after:-inset-3`）。
  - 破坏性动作与主操作留出安全间距，或折叠进二级菜单。
- **席克定律（Hick's Law）**：
  - 局部工具栏/卡片底部**最多 1 个 Primary 按钮**；其余降级为 `outline` / `ghost` 或收进 `<DropdownMenu>`。
  - 单层菜单/选项超过 7 项时，分组（`DropdownMenuLabel` + `Separator`）或提供搜索。
- **多尔蒂阈值（Doherty Threshold · < 400ms）**：
  - 点击后 **< 100ms** 必须有视觉回执（物理下陷 `translate-y-px` / `Button loading` / 乐观更新）。
  - 超过 400ms 的异步加载必须展示布局近似的 `<Skeleton />` 或进度状态，绝不假死白屏。

### 5. Rauno Freiberg（Invisible Details / Web Interface Guidelines）
- **键盘与焦点一等公民**：完整 `Tab` 焦点流、清晰的 `focus-visible` 环、`Esc` 关闭浮层且焦点回到原触发器。
- **光学对齐**：带图标的按钮图标侧内边距微收（`has-data-[icon=inline-start]`），动态数字与表格金额一律 `tabular-nums` 防止左右抖动。
- **防意外触发**：Tooltip 默认延迟 `300ms`（鼠标路过不闪烁）；表单提交期间按钮自动 `disabled` + `aria-busy="true"` 防重复提交。

---

## 三、第三步：动效与过渡（表达因果，克制留白）

### 6. Emil Kowalski（Animations on the Web）— 何时加，何时坚决不加
- **应该加动效（建立空间与因果）**：
  - **来源感知（Origin-aware）**：Popover / Menu 从触发器边缘展开（`origin-(--radix-...)`）；深浅色切换通过 View Transitions 从点击的按钮位置扩散光波（[theme-transition.ts](../../../lib/theme-transition.ts)）。
  - **空间方向**：步骤条/日期翻页用 `<SharedAxisSwitch>` 沿操作方向滑入滑出。
  - **容器连续性**：Tab/分段滑块用 `<SharedPillGroup>`（`layoutId` 弹簧滑动）；列表增删重排用 `<AnimatedList>`。
  - **数值变化**：KPI 变动用 `<NumberTicker>`。
- **坚决不加动效**：
  - **高频键盘交互**（命令面板上下选中、快捷键切焦点、代码编辑器光标）必须零延迟即时响应。
  - **无意义循环装饰**（不停弹跳的图标、呼吸发光的普通按钮）。
  - **从 `scale(0)` 弹出**：弹层缩放一律从 `0.95–0.98` 起步，幅度克制。
- **物理与节奏**：
  - 位移/尺寸/布局用 **可打断的 Spring**（中途改点立刻顺滑折返）；透明度/颜色用 **M3 缓动**。
  - **退场快于进场**（`EXIT_FACTOR = 0.7`）；高度展开关闭回弹（`springs.*Flat`，`bounce: 0`）。

### 7. Apple HIG（Motion & Feedback）
- 动效永远是配角：辅助理解“从哪来、到哪去、是否成功”，绝不拖慢熟练用户的操作速度。
- 尊重 `prefers-reduced-motion`：开启时自动降级为纯淡入淡出或直接切换，零位移、零缩放。

---

## 四、第四步：结果呈现 & 反冗余原则

### 8. Edward Tufte《数据墨水比》（Data-Ink Ratio）
> 屏幕上的每一个像素、每一根线、每一个字，都必须为传达信息服务。

- **结果闭环**：每次操作都有与风险对等的结果反馈——轻量/可逆操作立即生效 + 带「撤销」的 Toast；不可逆操作用 Dialog 确认；报错时保留用户输入并在原位指出原因与重试按钮。
- **删掉“找补文字”**：先问“删掉这行说明文字后用户还懂吗？”如果不懂，先优化图标、标签、纵深或默认状态，而不是继续加字。
- **删掉“冗余入口”**：检查同一屏内是否用两套控件干了同一件事（如页头已有主题选择器，Hero 里就不重复摆色板；列表已有状态筛选 Tab，工具栏就不重复放状态下拉框）。

---

## 五、正反对照速查（AI 写代码 & 审查必查）

| 场景 | 反面（Bad — 踩坑） | 正面（Good — 符合本体系） | 依据 |
|---|---|---|---|
| 卡片标题下方 | 每张卡片都写两行“这里用来配置 XX 的参数，点击下方按钮生效” | 标题精准自明，删掉找补副标题；仅在有真实风险/约束时给 1 行短提示 | 反误区 ① / Tufte |
| 同一功能入口 | 顶栏有「切换主题」，页面中间又放一排「一键试色」 | 全站唯一明确入口（顶栏「主题色」），不制造多套路径 | 反误区 ② / Hick |
| 表单区分填与选 | Input 和 Select 长得完全一模一样，靠 placeholder 写“请选择/请输入” | Input 内凹（`shadow-well`），SelectTrigger 抬升（`shadow-raised`）+ 右侧箭头 | Norman 可供性 |
| 区块分组 | 每两行之间都画一条横线，卡片里再套一层带边框的卡片 | 用 `gap-2` vs `gap-6` 间距分组，仅在必要处用 1 层 Card | 格式塔 / Refactoring UI |
| 主题切换 | 硬闪一下切到暗色，毫无过渡感 | 点击按钮触发 View Transition 圆形扩散；按 `D` 柔和 crossfade | 步骤 3 / Emil / HIG |
| 按钮反馈 | 表单提交时页面没变化，1 秒后突然弹出成功 | 点击即下陷 + `<Button loading>`（<100ms 反馈）+ 完成后 Toast 回执 | Doherty / 步骤 2–4 |
| 危险删除 | 点删除直接永久清空，或对归档这种可逆操作也弹重确认框 | 不可逆 → `Dialog`（确认在右）；可逆 → 立即执行 + Undo Toast | Norman 容错 / 步骤 4 |
| 高频键盘操作 | 方向键切换菜单项时加 300ms 弹簧延迟 | 键盘高亮切换保持即时或 `duration-fast`，绝不拖慢操作 | Emil / HIG |
