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
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Popover,
  PopoverContent,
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
      toast.success("更改已保存")
    }, 800)
  }

  return (
    <section id="components" className="scroll-mt-20 space-y-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-heading text-xl font-semibold tracking-tight">
          02 · Components
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          Radix primitives · 36px baseline
        </span>
      </div>

      {/* Buttons & Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Button &amp; Badge</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tonal">Tonal</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="destructive-soft">Soft Danger</Button>
            <Button variant="link">Link</Button>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-2.5">
            <Button size="xs" variant="outline">XS</Button>
            <Button size="sm" variant="outline">SM · 32</Button>
            <Button size="default" variant="outline">MD · 36</Button>
            <Button size="lg" variant="outline">LG · 40</Button>
            <Button loading={saving} onClick={triggerSaving}>
              {saving ? "保存中…" : "测试 Loading"}
            </Button>
            <Button disabled>Disabled</Button>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" aria-label="快捷新建">
                  <PlusIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <span>新建</span>
                <KbdGroup>
                  <Kbd>⌘</Kbd>
                  <Kbd>N</Kbd>
                </KbdGroup>
              </TooltipContent>
            </Tooltip>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">Primary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="tonal">Tonal</Badge>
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
          <CardTitle>Form · 凹槽输入与抬升选择</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <Field>
              <FieldLabel htmlFor="demo-name">名称</FieldLabel>
              <Input id="demo-name" defaultValue="Slzx1 Workspace" placeholder="输入名称…" />
            </Field>

            <Field data-invalid="true">
              <FieldLabel htmlFor="demo-slug">标识</FieldLabel>
              <Input
                id="demo-slug"
                defaultValue="invalid slug!"
                aria-invalid="true"
              />
              <FieldError>仅限小写字母、数字和连字符</FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="demo-disabled">只读 ID</FieldLabel>
              <Input id="demo-disabled" defaultValue="ws_01J9SLZX1UI" disabled />
            </Field>
          </div>

          <div className="space-y-4">
            <Field>
              <FieldLabel htmlFor="demo-role">权限</FieldLabel>
              <Select defaultValue="editor">
                <SelectTrigger id="demo-role" className="w-full">
                  <SelectValue placeholder="选择角色" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">管理员</SelectItem>
                  <SelectItem value="editor">编辑者</SelectItem>
                  <SelectItem value="viewer">访客</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="demo-bio">备注</FieldLabel>
              <Textarea
                id="demo-bio"
                placeholder="输入备注…"
                defaultValue="内凹槽暗示可输入，抬升按钮暗示可点击。"
              />
            </Field>

            <div className="space-y-3 rounded-card border border-border/80 bg-surface-container-low p-3.5 shadow-well">
              <Field orientation="horizontal">
                <Switch
                  id="demo-autosave"
                  checked={autoSave}
                  onCheckedChange={setAutoSave}
                />
                <FieldContent>
                  <FieldLabel htmlFor="demo-autosave">自动保存</FieldLabel>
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
                  <FieldLabel htmlFor="demo-notify">状态变更通知</FieldLabel>
                </FieldContent>
              </Field>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overlays & Tabs */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Overlays &amp; Toast</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>确认归档此项目？</DialogTitle>
                    <DialogDescription>
                      归档后将移至只读列表，可随时恢复。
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
                          toast("已归档", {
                            action: {
                              label: "撤销",
                              onClick: () => toast.success("已恢复"),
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

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Sheet</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>任务详情</SheetTitle>
                    <SheetDescription>WS-104</SheetDescription>
                  </SheetHeader>
                  <div className="space-y-4 px-6">
                    <Field>
                      <FieldLabel htmlFor="sheet-title">标题</FieldLabel>
                      <Input id="sheet-title" defaultValue="微立体 2.5D 按钮材质" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="sheet-note">说明</FieldLabel>
                      <Textarea id="sheet-note" defaultValue="顶光高光 + 接触阴影 + 按下下陷。" />
                    </Field>
                  </div>
                  <SheetFooter>
                    <SheetClose asChild>
                      <Button variant="outline">取消</Button>
                    </SheetClose>
                    <SheetClose asChild>
                      <Button onClick={() => toast.success("已更新")}>保存</Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    Menu
                    <ChevronDownIcon data-icon="inline-end" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuLabel>操作</DropdownMenuLabel>
                  <DropdownMenuGroup>
                    <DropdownMenuItem onSelect={() => toast.info("已复制")}>
                      <CopyIcon />
                      复制
                      <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => toast.info("设置")}>
                      <SettingsIcon />
                      设置
                      <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem
                    checked={showCompact}
                    onCheckedChange={setShowCompact}
                  >
                    紧凑密度
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() =>
                      toast.error("已删除", {
                        action: { label: "撤销", onClick: () => toast.success("已恢复") },
                      })
                    }
                  >
                    <Trash2Icon />
                    删除
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">Popover</Button>
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverHeader>
                    <PopoverTitle>快速筛选</PopoverTitle>
                  </PopoverHeader>
                  <Input placeholder="输入关键词…" />
                </PopoverContent>
              </Popover>
            </div>

            <Separator />

            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => toast.success("同步成功")}>
                Success
              </Button>
              <Button size="sm" variant="outline" onClick={() => toast.info("发现新版本")}>
                Info
              </Button>
              <Button size="sm" variant="outline" onClick={() => toast.warning("已切至离线缓存")}>
                Warning
              </Button>
              <Button
                size="sm"
                variant="destructive-soft"
                onClick={() =>
                  toast.error("已删除 3 条记录", {
                    action: { label: "撤销", onClick: () => toast.success("已恢复") },
                  })
                }
              >
                Undo Toast
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">概览</TabsTrigger>
                <TabsTrigger value="tokens">变量</TabsTrigger>
                <TabsTrigger value="rules">规范</TabsTrigger>
              </TabsList>
              <TabsContent
                value="overview"
                className="rounded-card border border-border/70 bg-surface-container-low p-3.5 text-muted-foreground shadow-well"
              >
                凹槽轨道 + 抬升激活帽，焦点方向键切换。
              </TabsContent>
              <TabsContent
                value="tokens"
                className="rounded-card border border-border/70 bg-surface-container-low p-3.5 text-muted-foreground shadow-well"
              >
                颜色、圆角、纵深阴影全部声明在 globals.css。
              </TabsContent>
              <TabsContent
                value="rules"
                className="rounded-card border border-border/70 bg-surface-container-low p-3.5 text-muted-foreground shadow-well"
              >
                局部切换用凹槽 Tabs，页头导航用 Line Tabs。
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
                Line 变体 · 12 条更新
              </TabsContent>
              <TabsContent value="unread" className="pt-2 text-muted-foreground">
                暂无未读
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Three essential states */}
      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Loading</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-16 w-full rounded-card" />
          </CardContent>
        </Card>

        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderOpenIcon />
            </EmptyMedia>
            <EmptyTitle>暂无视图</EmptyTitle>
            <EmptyDescription>保存常用筛选以便复用</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm" onClick={() => toast.success("已创建视图")}>
              <PlusIcon data-icon="inline-start" />
              新建视图
            </Button>
          </EmptyContent>
        </Empty>

        <Card>
          <CardHeader>
            <div className="flex size-9 items-center justify-center rounded-card border border-destructive/25 bg-destructive-container text-destructive-container-foreground">
              <AlertCircleIcon className="size-4" />
            </div>
            <CardTitle>加载失败</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            服务暂时无响应
          </CardContent>
          <CardFooter>
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.info("正在重试…")}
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
