"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Presence } from "@/components/motion/presence"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export const workspaceSettingsSchema = z.object({
  name: z.string().min(2, "名称至少 2 个字符").max(40, "名称不超过 40 个字符"),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, "仅支持小写字母、数字和连字符")
    .min(3, "标识至少 3 个字符"),
  defaultRole: z.enum(["admin", "editor", "viewer"]),
  description: z.string().max(160, "说明不超过 160 字"),
  autoArchive: z.boolean(),
  weeklyDigest: z.boolean(),
})

export type WorkspaceSettingsValues = z.infer<typeof workspaceSettingsSchema>

export interface SettingsFormProps {
  initialValues: WorkspaceSettingsValues
  onSave?: (values: WorkspaceSettingsValues) => Promise<void> | void
}

/**
 * Validated settings form (react-hook-form + zod) with a floating dirty-state
 * save bar that only appears when unsaved changes exist.
 */
export function SettingsForm({ initialValues, onSave }: SettingsFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<WorkspaceSettingsValues>({
    resolver: zodResolver(workspaceSettingsSchema),
    defaultValues: initialValues,
  })

  async function onSubmit(values: WorkspaceSettingsValues) {
    if (onSave) {
      await onSave(values)
    } else {
      await new Promise((r) => setTimeout(r, 500))
    }
    reset(values)
    toast.success("工作区设置已保存")
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pb-16">
      <Card>
        <CardHeader>
          <CardTitle>基本信息</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.name) || undefined}>
            <FieldLabel htmlFor="settings-name">工作区名称</FieldLabel>
            <Input
              id="settings-name"
              aria-invalid={Boolean(errors.name) || undefined}
              {...register("name")}
            />
            <FieldError>{errors.name?.message}</FieldError>
          </Field>

          <Field data-invalid={Boolean(errors.slug) || undefined}>
            <FieldLabel htmlFor="settings-slug">访问标识</FieldLabel>
            <Input
              id="settings-slug"
              className="font-mono"
              aria-invalid={Boolean(errors.slug) || undefined}
              {...register("slug")}
            />
            <FieldError>{errors.slug?.message}</FieldError>
          </Field>

          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="settings-role">新成员默认权限</FieldLabel>
            <Controller
              control={control}
              name="defaultRole"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="settings-role" className="w-full sm:w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">管理员</SelectItem>
                    <SelectItem value="editor">编辑者</SelectItem>
                    <SelectItem value="viewer">访客</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </Field>

          <Field
            className="sm:col-span-2"
            data-invalid={Boolean(errors.description) || undefined}
          >
            <FieldLabel htmlFor="settings-desc">简介</FieldLabel>
            <Textarea
              id="settings-desc"
              aria-invalid={Boolean(errors.description) || undefined}
              {...register("description")}
            />
            <FieldError>{errors.description?.message}</FieldError>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>自动化</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3.5 rounded-card border border-border/80 bg-surface-container-low p-4 shadow-well">
            <Controller
              control={control}
              name="autoArchive"
              render={({ field }) => (
                <Field orientation="horizontal">
                  <Switch
                    id="settings-archive"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor="settings-archive">
                      完成后 30 天自动归档
                    </FieldLabel>
                  </FieldContent>
                </Field>
              )}
            />
            <Separator />
            <Controller
              control={control}
              name="weeklyDigest"
              render={({ field }) => (
                <Field orientation="horizontal">
                  <Switch
                    id="settings-digest"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor="settings-digest">
                      每周一发送进度摘要
                    </FieldLabel>
                  </FieldContent>
                </Field>
              )}
            />
          </div>
        </CardContent>
      </Card>

      {/* Dirty-state sticky save bar */}
      <Presence
        show={isDirty}
        preset="slide-up"
        className="sticky bottom-4 z-20"
      >
        <div className="flex items-center justify-between gap-3 rounded-overlay border border-border bg-popover px-4 py-3 shadow-overlay">
          <span className="text-sm font-medium text-foreground">
            有未保存的更改
          </span>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => reset()}
            >
              放弃
            </Button>
            <Button type="submit" size="sm" loading={isSubmitting}>
              保存更改
            </Button>
          </div>
        </div>
      </Presence>
    </form>
  )
}
