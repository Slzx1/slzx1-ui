"use client"

import * as React from "react"
import Link from "next/link"
import type { ColumnDef } from "@tanstack/react-table"
import {
  ArchiveIcon,
  ArrowLeftIcon,
  CheckCircle2Icon,
  CircleDotIcon,
  ClockIcon,
  LayersIcon,
  ListTodoIcon,
  MoonIcon,
  PlusIcon,
  SettingsIcon,
  Trash2Icon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"

import { AppShell, type ShellNavItem } from "@/components/blocks/app-shell"
import {
  CommandMenu,
  type CommandGroupItem,
} from "@/components/blocks/command-menu"
import {
  ConfirmDialog,
  runUndoable,
} from "@/components/blocks/confirm-dialog"
import { DataTable } from "@/components/blocks/data-table"
import {
  SettingsForm,
  type WorkspaceSettingsValues,
} from "@/components/blocks/settings-form"
import { NumberTicker } from "@/components/motion/number-ticker"
import { SharedPillGroup } from "@/components/motion/shared-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { transitionTheme } from "@/lib/theme-transition"

type IssueStatus = "todo" | "in-progress" | "done"
type IssuePriority = "high" | "medium" | "low"

interface Issue {
  id: string
  title: string
  status: IssueStatus
  priority: IssuePriority
  owner: string
  updatedAt: string
  note: string
}

const INITIAL_ISSUES: Issue[] = [
  {
    id: "SLZ-101",
    title: "完善 2.5D 顶光按钮与凹槽输入规范",
    status: "done",
    priority: "high",
    owner: "Lin",
    updatedAt: "10 分钟前",
    note: "完成 Z -1 到 Z +3 光影阶梯并同步 globals.css。",
  },
  {
    id: "SLZ-102",
    title: "修复移动端深浅色切换圆形扩散露角",
    status: "done",
    priority: "high",
    owner: "Lin",
    updatedAt: "25 分钟前",
    note: "扩展半径覆盖动态地址栏高度，补充 fill: forwards。",
  },
  {
    id: "SLZ-103",
    title: "接入 DataTable 批量操作与三态骨架屏",
    status: "in-progress",
    priority: "high",
    owner: "Chen",
    updatedAt: "1 小时前",
    note: "支持排序、搜索、分页、选中批量归档与行详情抽屉。",
  },
  {
    id: "SLZ-104",
    title: "编写 SettingsForm 脏状态浮动保存条",
    status: "in-progress",
    priority: "medium",
    owner: "Zhou",
    updatedAt: "2 小时前",
    note: "仅在有未保存改动时滑出，避免常驻干扰。",
  },
  {
    id: "SLZ-105",
    title: "补充 audit 静态违规扫描脚本",
    status: "todo",
    priority: "medium",
    owner: "Lin",
    updatedAt: "今天",
    note: "扫描任意像素值、硬编码颜色与遗漏 reduced-motion。",
  },
  {
    id: "SLZ-106",
    title: "撰写 ui-review 审查 Skill 模板",
    status: "todo",
    priority: "medium",
    owner: "Chen",
    updatedAt: "昨天",
    note: "按四步表达闭环与两条反模式分级出报告。",
  },
  {
    id: "SLZ-107",
    title: "命令面板 ⌘K 零延迟键盘导航验证",
    status: "done",
    priority: "low",
    owner: "Zhou",
    updatedAt: "2 天前",
    note: "遵循 Emil 高频键盘操作零过渡延迟原则。",
  },
]

const STATUS_META: Record<
  IssueStatus,
  { label: string; variant: "secondary" | "info" | "success" }
> = {
  todo: { label: "待处理", variant: "secondary" },
  "in-progress": { label: "进行中", variant: "info" },
  done: { label: "已完成", variant: "success" },
}

const PRIORITY_META: Record<
  IssuePriority,
  { label: string; variant: "destructive" | "warning" | "outline" }
> = {
  high: { label: "高", variant: "destructive" },
  medium: { label: "中", variant: "warning" },
  low: { label: "低", variant: "outline" },
}

const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "全部" },
  { value: "todo", label: "待处理" },
  { value: "in-progress", label: "进行中" },
  { value: "done", label: "已完成" },
] as const

const INITIAL_SETTINGS: WorkspaceSettingsValues = {
  name: "Slzx1 Product Studio",
  slug: "slzx1-studio",
  defaultRole: "editor",
  description: "基于 @slzx1 2.5D 设计系统搭建的示例工作台。",
  autoArchive: true,
  weeklyDigest: false,
}

export default function DemoWorkspacePage() {
  const { resolvedTheme, setTheme } = useTheme()
  const [section, setSection] = React.useState<"issues" | "settings">("issues")
  const [issues, setIssues] = React.useState<Issue[]>(INITIAL_ISSUES)
  const [statusFilter, setStatusFilter] =
    React.useState<(typeof STATUS_FILTER_OPTIONS)[number]["value"]>("all")
  const [cmdOpen, setCmdOpen] = React.useState(false)
  const [activeIssue, setActiveIssue] = React.useState<Issue | null>(null)
  const [pendingDelete, setPendingDelete] = React.useState<Issue[] | null>(null)
  const [simLoading, setSimLoading] = React.useState(false)
  const nextNum = React.useRef(108)

  const filteredIssues = React.useMemo(
    () =>
      statusFilter === "all"
        ? issues
        : issues.filter((i) => i.status === statusFilter),
    [issues, statusFilter]
  )

  const stats = React.useMemo(
    () => ({
      total: issues.length,
      inProgress: issues.filter((i) => i.status === "in-progress").length,
      done: issues.filter((i) => i.status === "done").length,
    }),
    [issues]
  )

  function createIssue() {
    const id = `SLZ-${nextNum.current++}`
    const created: Issue = {
      id,
      title: `新任务 ${id}`,
      status: "todo",
      priority: "medium",
      owner: "Lin",
      updatedAt: "刚刚",
      note: "",
    }
    setIssues((prev) => [created, ...prev])
    setActiveIssue(created)
    toast.success(`已创建 ${id}`)
  }

  function archiveIssues(targets: Issue[], clear: () => void) {
    const ids = new Set(targets.map((t) => t.id))
    const snapshot = issues
    runUndoable({
      message: `已归档 ${targets.length} 条任务`,
      onCommit: () => {
        setIssues((prev) => prev.filter((i) => !ids.has(i.id)))
        clear()
      },
      onUndo: () => setIssues(snapshot),
    })
  }

  function updateActiveIssue(patch: Partial<Issue>) {
    if (!activeIssue) return
    const next = { ...activeIssue, ...patch, updatedAt: "刚刚" }
    setActiveIssue(next)
    setIssues((prev) => prev.map((i) => (i.id === next.id ? next : i)))
  }

  const columns = React.useMemo<ColumnDef<Issue, unknown>[]>(
    () => [
      {
        accessorKey: "id",
        header: "编号",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-muted-foreground">
            {row.original.id}
          </span>
        ),
      },
      {
        accessorKey: "title",
        header: "任务",
        cell: ({ row }) => (
          <span className="font-medium text-foreground">
            {row.original.title}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "状态",
        cell: ({ row }) => {
          const meta = STATUS_META[row.original.status]
          return <Badge variant={meta.variant}>{meta.label}</Badge>
        },
      },
      {
        accessorKey: "priority",
        header: "优先级",
        cell: ({ row }) => {
          const meta = PRIORITY_META[row.original.priority]
          return <Badge variant={meta.variant}>{meta.label}</Badge>
        },
      },
      {
        accessorKey: "owner",
        header: "负责人",
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.owner}</span>
        ),
      },
      {
        accessorKey: "updatedAt",
        header: "更新",
        enableSorting: false,
        cell: ({ row }) => (
          <span className="text-xs text-muted-foreground tabular-nums">
            {row.original.updatedAt}
          </span>
        ),
      },
    ],
    []
  )

  const navItems: ShellNavItem[] = [
    {
      id: "issues",
      label: "任务列表",
      icon: <ListTodoIcon />,
      badge: stats.total,
    },
    {
      id: "settings",
      label: "工作区设置",
      icon: <SettingsIcon />,
    },
  ]

  const commandGroups: CommandGroupItem[] = [
    {
      heading: "导航",
      items: [
        {
          id: "nav-issues",
          label: "前往任务列表",
          icon: <ListTodoIcon />,
          onSelect: () => setSection("issues"),
        },
        {
          id: "nav-settings",
          label: "前往工作区设置",
          icon: <SettingsIcon />,
          onSelect: () => setSection("settings"),
        },
      ],
    },
    {
      heading: "操作",
      items: [
        {
          id: "act-new",
          label: "新建任务",
          icon: <PlusIcon />,
          shortcut: "N",
          onSelect: () => {
            setSection("issues")
            createIssue()
          },
        },
        {
          id: "act-loading",
          label: "模拟表格加载态（1.2s）",
          icon: <ClockIcon />,
          onSelect: () => {
            setSection("issues")
            setSimLoading(true)
            setTimeout(() => setSimLoading(false), 1200)
          },
        },
        {
          id: "act-theme",
          label: "切换亮 / 暗色主题",
          icon: <MoonIcon />,
          shortcut: "D",
          onSelect: () =>
            transitionTheme(
              resolvedTheme === "dark" ? "light" : "dark",
              setTheme
            ),
        },
      ],
    },
  ]

  return (
    <>
      <AppShell
        brand={
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-control border border-primary-bottom/70 bg-tactile-primary text-primary-foreground shadow-primary">
              <LayersIcon className="size-3.5" />
            </div>
            <span className="font-heading text-sm font-semibold tracking-tight">
              Slzx1 Demo
            </span>
          </div>
        }
        navItems={navItems}
        activeId={section}
        onSelect={(id) => setSection(id as "issues" | "settings")}
        title={section === "issues" ? "任务列表" : "工作区设置"}
        onOpenCommand={() => setCmdOpen(true)}
        sidebarFooter={
          <Button variant="outline" size="sm" className="w-full justify-start" asChild>
            <Link href="/">
              <ArrowLeftIcon data-icon="inline-start" />
              返回 Showcase
            </Link>
          </Button>
        }
      >
        {section === "issues" ? (
          <div className="space-y-6">
            {/* Compact KPI strip */}
            <div className="grid grid-cols-3 gap-3.5">
              <Card size="sm">
                <CardContent className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-xs text-muted-foreground">全部任务</div>
                    <div className="font-heading text-2xl font-semibold">
                      <NumberTicker value={stats.total} />
                    </div>
                  </div>
                  <ListTodoIcon className="size-4 text-muted-foreground" />
                </CardContent>
              </Card>
              <Card size="sm">
                <CardContent className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-xs text-muted-foreground">进行中</div>
                    <div className="font-heading text-2xl font-semibold">
                      <NumberTicker value={stats.inProgress} />
                    </div>
                  </div>
                  <CircleDotIcon className="size-4 text-info" />
                </CardContent>
              </Card>
              <Card size="sm">
                <CardContent className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-xs text-muted-foreground">已完成</div>
                    <div className="font-heading text-2xl font-semibold">
                      <NumberTicker value={stats.done} />
                    </div>
                  </div>
                  <CheckCircle2Icon className="size-4 text-success" />
                </CardContent>
              </Card>
            </div>

            <DataTable
              columns={columns}
              data={filteredIssues}
              loading={simLoading}
              searchPlaceholder="搜索任务编号、标题或负责人…"
              onRowClick={(row) => setActiveIssue(row)}
              filterSlot={
                <SharedPillGroup
                  options={STATUS_FILTER_OPTIONS}
                  value={statusFilter}
                  onValueChange={setStatusFilter}
                />
              }
              primaryAction={
                <Button onClick={createIssue}>
                  <PlusIcon data-icon="inline-start" />
                  新建任务
                </Button>
              }
              renderBulkActions={(selected, clear) => (
                <>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => archiveIssues(selected, clear)}
                  >
                    <ArchiveIcon data-icon="inline-start" />
                    归档
                  </Button>
                  <Button
                    size="xs"
                    variant="destructive"
                    onClick={() => setPendingDelete(selected)}
                  >
                    <Trash2Icon data-icon="inline-start" />
                    永久删除
                  </Button>
                </>
              )}
              emptyTitle="当前筛选下没有任务"
              emptyDescription="切换状态或新建一条任务"
              emptyAction={
                <Button size="sm" onClick={createIssue}>
                  <PlusIcon data-icon="inline-start" />
                  新建任务
                </Button>
              }
            />
          </div>
        ) : (
          <SettingsForm initialValues={INITIAL_SETTINGS} />
        )}
      </AppShell>

      {/* Detail Sheet */}
      <Sheet
        open={Boolean(activeIssue)}
        onOpenChange={(open) => !open && setActiveIssue(null)}
      >
        <SheetContent>
          {activeIssue && (
            <>
              <SheetHeader>
                <SheetTitle>{activeIssue.id}</SheetTitle>
                <SheetDescription>{activeIssue.updatedAt}</SheetDescription>
              </SheetHeader>
              <div className="space-y-4 px-6">
                <Field>
                  <FieldLabel htmlFor="detail-title">标题</FieldLabel>
                  <Input
                    id="detail-title"
                    value={activeIssue.title}
                    onChange={(e) =>
                      updateActiveIssue({ title: e.target.value })
                    }
                  />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field>
                    <FieldLabel htmlFor="detail-status">状态</FieldLabel>
                    <Select
                      value={activeIssue.status}
                      onValueChange={(v) =>
                        updateActiveIssue({ status: v as IssueStatus })
                      }
                    >
                      <SelectTrigger id="detail-status" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todo">待处理</SelectItem>
                        <SelectItem value="in-progress">进行中</SelectItem>
                        <SelectItem value="done">已完成</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="detail-priority">优先级</FieldLabel>
                    <Select
                      value={activeIssue.priority}
                      onValueChange={(v) =>
                        updateActiveIssue({ priority: v as IssuePriority })
                      }
                    >
                      <SelectTrigger id="detail-priority" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">高</SelectItem>
                        <SelectItem value="medium">中</SelectItem>
                        <SelectItem value="low">低</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="detail-note">备注</FieldLabel>
                  <Textarea
                    id="detail-note"
                    value={activeIssue.note}
                    onChange={(e) =>
                      updateActiveIssue({ note: e.target.value })
                    }
                  />
                </Field>
              </div>
              <SheetFooter>
                <Button
                  variant="destructive-soft"
                  onClick={() => {
                    setPendingDelete([activeIssue])
                  }}
                >
                  删除
                </Button>
                <SheetClose asChild>
                  <Button
                    onClick={() => toast.success(`已保存 ${activeIssue.id}`)}
                  >
                    完成
                  </Button>
                </SheetClose>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Irreversible Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title={`永久删除 ${pendingDelete?.length ?? 0} 条任务？`}
        description="此操作不可撤销，相关记录将被永久清除。"
        confirmLabel="永久删除"
        onConfirm={() => {
          if (!pendingDelete) return
          const ids = new Set(pendingDelete.map((t) => t.id))
          setIssues((prev) => prev.filter((i) => !ids.has(i.id)))
          if (activeIssue && ids.has(activeIssue.id)) setActiveIssue(null)
          toast.success(`已永久删除 ${pendingDelete.length} 条任务`)
          setPendingDelete(null)
        }}
      />

      {/* ⌘K Command Palette */}
      <CommandMenu
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        groups={commandGroups}
      />
    </>
  )
}
