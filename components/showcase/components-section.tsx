"use client"

import * as React from "react"
import {
  AlertCircleIcon,
  BellIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  FolderOpenIcon,
  PlusIcon,
  RefreshCwIcon,
  SettingsIcon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function ComponentsSection() {
  const [saving, setSaving] = React.useState(false)
  const [showCompact, setShowCompact] = React.useState(false)
  const [autoSave, setAutoSave] = React.useState(true)
  const [notify, setNotify] = React.useState(true)

  function triggerSaving() {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast.success("更改已保存", { description: "所有组件已同步最新配置。" })
    }, 900)
  }

  return (
    <section id="components" className="scroll-mt-20 space-y-6">
      <div className="space-y-1">
        <Badge variant="tonal">02 · Components</Badge>
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          核心组件：全状态对照
        </h2>
        <p className="text-sm text-muted-foreground">
          基于 Radix 无障碍底座 + 语义 Token 定制。统一控件默认高度 36px，内置加载态、错误态、空状态与键盘导航。
        </p>
      </div>

      {/* Buttons & Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Button &amp; Badge</CardTitle>
          <CardDescription>
            每个区域最多 1 个 Primary 按钮；支持 M3 Tonal 按钮、柔和危险按钮和内置 loading 状态。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button>Primary</Button>
            <Button variant="tonal">Tonal</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="destructive-soft">Destructive Soft</Button>
            <Button variant="link">Link</Button>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-2.5">
            <Button size="xs">Extra Small</Button>
            <Button size="sm">Small (32px)</Button>
            <Button size="default">Default (36px)</Button>
            <Button size="lg">Large (40px)</Button>
            <Button loading={saving} onClick={triggerSaving}>
              {saving ? "保存中…" : "点击测试 Loading"}
            </Button>
            <Button disabled>Disabled</Button>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" aria-label="快捷新建">
                  <PlusIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <span>新建项目</span>
                <KbdGroup>
                  <Kbd>⌘</Kbd>
                  <Kbd>N</Kbd>
                </KbdGroup>
              </TooltipContent>
            </Tooltip>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">Default</Badge>
            <Badge variant="tonal">Tonal</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="success">
              <CheckIcon /> 已发布
            </Badge>
            <Badge variant="warning">待审核</Badge>
            <Badge variant="info">同步中</Badge>
            <Badge variant="destructive">已停用</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Form Controls */}
      <Card>
        <CardHeader>
          <CardTitle>表单控件与状态（Default / Disabled / Error）</CardTitle>
          <CardDescription>
            输入框自带柔和表面填充，悬停与聚焦反馈清晰，错误态使用 aria-invalid 与 FieldError 联动。
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <Field>
              <FieldLabel htmlFor="demo-name">工作区名称</FieldLabel>
              <Input id="demo-name" defaultValue="Slzx1 设计实验室" placeholder="输入名称…" />
              <FieldDescription>会显示在侧边栏顶部与共享链接中。</FieldDescription>
            </Field>

            <Field data-invalid="true">
              <FieldLabel htmlFor="demo-slug">短链接标识（错误态）</FieldLabel>
              <Input
                id="demo-slug"
                defaultValue="invalid slug!"
                aria-invalid="true"
              />
              <FieldError>只能包含小写字母、数字和连字符。</FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="demo-disabled">只读 ID（禁用态）</FieldLabel>
              <Input id="demo-disabled" defaultValue="ws_01J9SLZX1UI" disabled />
            </Field>
          </div>

          <div className="space-y-4">
            <Field>
              <FieldLabel htmlFor="demo-role">默认成员权限</FieldLabel>
              <Select defaultValue="editor">
                <SelectTrigger id="demo-role" className="w-full">
                  <SelectValue placeholder="选择角色" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">管理员 · 全部权限</SelectItem>
                  <SelectItem value="editor">编辑者 · 可修改内容</SelectItem>
                  <SelectItem value="viewer">访客 · 仅查看</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="demo-bio">项目说明</FieldLabel>
              <Textarea
                id="demo-bio"
                placeholder="补充项目背景或协作规范…"
                defaultValue="使用 M3 动态色板与 Motion 物理弹簧构建的工具型界面。"
              />
            </Field>

            <div className="space-y-3 rounded-card bg-surface-container-low p-3.5">
              <Field orientation="horizontal">
                <Switch
                  id="demo-autosave"
                  checked={autoSave}
                  onCheckedChange={setAutoSave}
                />
                <FieldContent>
                  <FieldLabel htmlFor="demo-autosave">自动保存草稿</FieldLabel>
                  <FieldDescription>停止输入 2 秒后同步到本地与云端。</FieldDescription>
                </FieldContent>
              </Field>
              <Separator />
              <Field orientation="horizontal">
                <Checkbox
                  id="demo-notify"
                  checked={notify}
                  onCheckedChange={(v) => setNotify(v === true)}
                />
                <FieldContent>
                  <FieldLabel htmlFor="demo-notify">允许状态变更通知</FieldLabel>
                </FieldContent>
              </Field>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overlays & Menus + Tabs */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>浮层与菜单（Dialog / Sheet / Menu / Popover / Toast）</CardTitle>
            <CardDescription>
              所有浮层使用 rounded-overlay (12px) 与多层柔和阴影，主操作在右。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {/* Dialog */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">打开 Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>确认归档此项目？</DialogTitle>
                    <DialogDescription>
                      归档后成员将无法继续编辑，但随时可以在「已归档」列表中恢复。
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">取消</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button
                        variant="destructive"
                        onClick={() =>
                          toast("项目已归档", {
                            action: {
                              label: "撤销",
                              onClick: () => toast.success("已撤销归档"),
                            },
                          })
                        }
                      >
                        确认归档
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Sheet */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">打开 Sheet 抽屉</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>任务详情</SheetTitle>
                    <SheetDescription>
                      用于查看/编辑上下文详情，不打断主列表浏览位置。
                    </SheetDescription>
                  </SheetHeader>
                  <div className="space-y-4 px-6">
                    <Field>
                      <FieldLabel htmlFor="sheet-title">标题</FieldLabel>
                      <Input id="sheet-title" defaultValue="升级主题色生成器" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="sheet-note">备注</FieldLabel>
                      <Textarea
                        id="sheet-note"
                        defaultValue="支持 Tonal Spot / Neutral / Vibrant 三种预设切换。"
                      />
                    </Field>
                  </div>
                  <SheetFooter>
                    <SheetClose asChild>
                      <Button variant="outline">关闭</Button>
                    </SheetClose>
                    <SheetClose asChild>
                      <Button onClick={() => toast.success("详情已更新")}>
                        保存修改
                      </Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              {/* DropdownMenu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    操作菜单
                    <ChevronDownIcon data-icon="inline-end" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-52">
                  <DropdownMenuLabel>常用操作</DropdownMenuLabel>
                  <DropdownMenuGroup>
                    <DropdownMenuItem onSelect={() => toast.info("已复制链接")}>
                      <CopyIcon />
                      复制链接
                      <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => toast.info("打开设置")}>
                      <SettingsIcon />
                      偏好设置
                      <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem
                    checked={showCompact}
                    onCheckedChange={setShowCompact}
                  >
                    紧凑模式预览
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() =>
                      toast.error("已移入回收站", {
                        action: { label: "撤销", onClick: () => toast.success("已恢复") },
                      })
                    }
                  >
                    <Trash2Icon />
                    删除条目
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Popover */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">Popover</Button>
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverHeader>
                    <PopoverTitle>轻量配置浮层</PopoverTitle>
                    <PopoverDescription>
                      适合放筛选条件、颜色选择或小表单，避免小题大做开 Dialog。
                    </PopoverDescription>
                  </PopoverHeader>
                  <Input placeholder="快速筛选关键词…" />
                </PopoverContent>
              </Popover>
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Toast 反馈（含撤销操作）
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="tonal"
                  onClick={() => toast.success("同步成功", { description: "共更新 12 个 Token。" })}
                >
                  Success
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => toast.info("有新版本可用")}
                >
                  Info
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.warning("网络波动，已切换本地缓存")}
                >
                  Warning
                </Button>
                <Button
                  size="sm"
                  variant="destructive-soft"
                  onClick={() =>
                    toast.error("已删除 3 条记录", {
                      action: { label: "撤销", onClick: () => toast.success("已恢复 3 条记录") },
                    })
                  }
                >
                  可撤销 Error
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Tabs（Tonal 容器与 Line 下划线）</CardTitle>
            <CardDescription>
              局部视图切换用默认 Tonal 样式，页面级二级导航用 Line 样式。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">概览</TabsTrigger>
                <TabsTrigger value="tokens">变量</TabsTrigger>
                <TabsTrigger value="usage">规范</TabsTrigger>
              </TabsList>
              <TabsContent
                value="overview"
                className="rounded-card bg-surface-container-low p-3.5 text-muted-foreground"
              >
                默认 Tabs 放置在 surface-container 上，选中项抬升为 bg-card + shadow-raised。
              </TabsContent>
              <TabsContent
                value="tokens"
                className="rounded-card bg-surface-container-low p-3.5 text-muted-foreground"
              >
                所有颜色、圆角和动效时长均在 globals.css 与 lib/motion.ts 中统一声明。
              </TabsContent>
              <TabsContent
                value="usage"
                className="rounded-card bg-surface-container-low p-3.5 text-muted-foreground"
              >
                使用方向键即可在标签之间切换焦点（Radix 原生支持）。
              </TabsContent>
            </Tabs>

            <Tabs defaultValue="all">
              <TabsList variant="line">
                <TabsTrigger value="all">
                  <SparklesIcon /> 全部
                </TabsTrigger>
                <TabsTrigger value="unread">
                  <BellIcon /> 未读
                </TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="pt-2 text-muted-foreground">
                Line 样式更克制，适合放在页头下方。
              </TabsContent>
              <TabsContent value="unread" className="pt-2 text-muted-foreground">
                当前没有未读通知。
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Three essential states: Loading / Empty / Error */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>加载态（Skeleton）</CardTitle>
            <CardDescription>保持与真实内容近似的布局骨架。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-20 w-full rounded-card" />
          </CardContent>
        </Card>

        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderOpenIcon />
            </EmptyMedia>
            <EmptyTitle>还没有保存的视图</EmptyTitle>
            <EmptyDescription>
              把常用筛选条件存成视图，下次一键直达。
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm" onClick={() => toast.success("已创建新视图")}>
              <PlusIcon data-icon="inline-start" />
              创建第一个视图
            </Button>
          </EmptyContent>
        </Empty>

        <Card variant="tonal">
          <CardHeader>
            <div className="flex size-9 items-center justify-center rounded-overlay bg-destructive-container text-destructive-container-foreground">
              <AlertCircleIcon className="size-4" />
            </div>
            <CardTitle>数据加载失败</CardTitle>
            <CardDescription>
              无法连接到服务，请检查网络或稍后重试。
            </CardDescription>
          </CardHeader>
          <CardFooter className="bg-transparent">
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.info("正在重新拉取数据…")}
            >
              <RefreshCwIcon data-icon="inline-start" />
              重试
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  )
}
