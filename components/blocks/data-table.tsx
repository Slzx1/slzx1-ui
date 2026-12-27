"use client"

import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table"
import {
  AlertCircleIcon,
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  InboxIcon,
  RefreshCwIcon,
  SearchIcon,
} from "lucide-react"

import { Presence } from "@/components/motion/presence"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export interface DataTableProps<TData> {
  columns: ColumnDef<TData, unknown>[]
  data: TData[]
  /** Accessor key for the global search box. If omitted, searches all columns. */
  searchPlaceholder?: string
  /** Optional toolbar slot on the left (e.g. SharedPillGroup status filter). */
  filterSlot?: React.ReactNode
  /** Optional single primary CTA on the right of the toolbar. */
  primaryAction?: React.ReactNode
  /** Render bulk actions when one or more rows are selected. */
  renderBulkActions?: (
    selectedRows: TData[],
    clearSelection: () => void
  ) => React.ReactNode
  /** Row click handler (e.g. open detail Sheet). */
  onRowClick?: (row: TData) => void
  /** Enable row selection checkboxes. */
  selectable?: boolean
  /** Page size (default 6). */
  pageSize?: number
  /** Async state: loading skeleton. */
  loading?: boolean
  /** Async state: error message + retry callback. */
  error?: string | null
  onRetry?: () => void
  /** Empty state copy & optional CTA. */
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: React.ReactNode
}

/**
 * Tactile 2.5D DataTable powered by TanStack Table.
 * Ships with sorting, search, pagination, row selection + animated bulk bar,
 * and all 3 required states (Loading Skeleton, Empty, Error + Retry).
 */
export function DataTable<TData>({
  columns,
  data,
  searchPlaceholder = "搜索…",
  filterSlot,
  primaryAction,
  renderBulkActions,
  onRowClick,
  selectable = true,
  pageSize = 6,
  loading = false,
  error = null,
  onRetry,
  emptyTitle = "暂无数据",
  emptyDescription = "调整筛选条件或新建条目",
  emptyAction,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = React.useState("")
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

  const allColumns = React.useMemo<ColumnDef<TData, unknown>[]>(() => {
    if (!selectable) return columns
    const selectCol: ColumnDef<TData, unknown> = {
      id: "_select",
      enableSorting: false,
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(v === true)}
          aria-label="全选当前页"
        />
      ),
      cell: ({ row }) => (
        <div onClick={(e) => e.stopPropagation()}>
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(v) => row.toggleSelected(v === true)}
            aria-label="选择当前行"
          />
        </div>
      ),
    }
    return [selectCol, ...columns]
  }, [columns, selectable])

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns: allColumns,
    state: { sorting, globalFilter, rowSelection },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  })

  const selectedRows = table
    .getFilteredSelectedRowModel()
    .rows.map((r) => r.original)

  const clearSelection = () => setRowSelection({})

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-64">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder={searchPlaceholder}
              className="pl-9"
              aria-label={searchPlaceholder}
            />
          </div>
          {filterSlot}
        </div>
        {primaryAction && <div className="shrink-0">{primaryAction}</div>}
      </div>

      {/* Bulk action bar (appears smoothly when rows are selected) */}
      <Presence show={selectedRows.length > 0 && Boolean(renderBulkActions)} preset="slide-up">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-primary/25 bg-primary-container px-4 py-2.5 text-sm text-primary-container-foreground shadow-raised">
          <span className="font-medium tabular-nums">
            已选 {selectedRows.length} 项
          </span>
          <div className="flex items-center gap-2">
            {renderBulkActions?.(selectedRows, clearSelection)}
            <Button size="xs" variant="ghost" onClick={clearSelection}>
              取消选择
            </Button>
          </div>
        </div>
      </Presence>

      {/* Error state */}
      {error ? (
        <Card className="items-center p-8 text-center">
          <div className="flex size-10 items-center justify-center rounded-card border border-destructive/25 bg-destructive-container text-destructive-container-foreground">
            <AlertCircleIcon className="size-5" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-semibold">加载失败</div>
            <p className="text-xs text-muted-foreground">{error}</p>
          </div>
          {onRetry && (
            <Button size="sm" variant="outline" onClick={onRetry}>
              <RefreshCwIcon data-icon="inline-start" />
              重试
            </Button>
          )}
        </Card>
      ) : loading ? (
        /* Loading skeleton */
        <Card className="gap-0 overflow-hidden p-0">
          <div className="border-b border-border bg-surface-container-low px-4 py-3">
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="divide-y divide-border">
            {Array.from({ length: pageSize }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-4 px-4 py-3.5">
                <Skeleton className="size-4 rounded-sm" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-16 rounded-control" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </Card>
      ) : table.getRowModel().rows.length === 0 ? (
        /* Empty state */
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>{emptyTitle}</EmptyTitle>
            <EmptyDescription>{emptyDescription}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            {globalFilter ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setGlobalFilter("")}
              >
                清除搜索条件
              </Button>
            ) : (
              emptyAction
            )}
          </EmptyContent>
        </Empty>
      ) : (
        /* Table */
        <Card className="gap-0 overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                {table.getHeaderGroups().map((hg) => (
                  <tr
                    key={hg.id}
                    className="border-b border-border bg-surface-container-low text-left text-xs font-medium text-muted-foreground"
                  >
                    {hg.headers.map((header) => {
                      const canSort = header.column.getCanSort()
                      const sorted = header.column.getIsSorted()
                      return (
                        <th key={header.id} className="px-4 py-2.5 font-medium">
                          {header.isPlaceholder ? null : canSort ? (
                            <button
                              type="button"
                              onClick={header.column.getToggleSortingHandler()}
                              className="inline-flex items-center gap-1 rounded-control px-1 py-0.5 -ml-1 transition-colors duration-fast hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
                            >
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                              {sorted === "asc" ? (
                                <ArrowUpIcon className="size-3.5 text-primary" />
                              ) : sorted === "desc" ? (
                                <ArrowDownIcon className="size-3.5 text-primary" />
                              ) : (
                                <ArrowUpDownIcon className="size-3 opacity-50" />
                              )}
                            </button>
                          ) : (
                            flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )
                          )}
                        </th>
                      )
                    })}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-border">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    data-selected={row.getIsSelected() || undefined}
                    onClick={
                      onRowClick ? () => onRowClick(row.original) : undefined
                    }
                    className={cn(
                      "transition-colors duration-fast hover:bg-surface-container-low/80 data-[selected=true]:bg-primary-container/35",
                      onRowClick && "cursor-pointer"
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 align-middle">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border bg-surface-container-low/60 px-4 py-2.5 text-xs text-muted-foreground">
            <span className="tabular-nums">
              共 {table.getFilteredRowModel().rows.length} 条 · 第{" "}
              {table.getState().pagination.pageIndex + 1} /{" "}
              {Math.max(1, table.getPageCount())} 页
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="icon-xs"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                aria-label="上一页"
              >
                <ChevronLeftIcon />
              </Button>
              <Button
                variant="outline"
                size="icon-xs"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                aria-label="下一页"
              >
                <ChevronRightIcon />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
