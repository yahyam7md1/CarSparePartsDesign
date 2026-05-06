import { useEffect, useId, useMemo, useState, type FormEvent } from 'react'
import { Plus, X } from 'lucide-react'
import type { CategoryPair } from '../pages/CategoriesPage'
import {
  adminField,
  adminFieldLabel,
  adminModalBody,
  adminModalHeader,
  adminModalShell,
  adminModalTitle,
} from '../adminUi'

export type CategoryFormSavePayload = Pick<
  CategoryPair,
  'parentEn' | 'parentAr' | 'subEn' | 'subAr'
>

type CategoryFormModalProps = {
  open: boolean
  onClose: () => void
  editing: CategoryPair | null
  parentOptions: string[]
  onSave: (payload: CategoryFormSavePayload) => void
}

export function CategoryFormModal({
  open,
  onClose,
  editing,
  parentOptions,
  onSave,
}: CategoryFormModalProps) {
  const dialogId = useId()
  const [parentEn, setParentEn] = useState('')
  const [parentAr, setParentAr] = useState('')
  const [subEn, setSubEn] = useState('')
  const [subAr, setSubAr] = useState('')

  const datalistId = useMemo(() => `${dialogId}-parents`, [dialogId])

  useEffect(() => {
    if (!open) return
    if (editing) {
      setParentEn(editing.parentEn)
      setParentAr(editing.parentAr)
      setSubEn(editing.subEn)
      setSubAr(editing.subAr)
    } else {
      setParentEn('')
      setParentAr('')
      setSubEn('')
      setSubAr('')
    }
  }, [open, editing])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!parentEn.trim() || !parentAr.trim()) return
    onSave({
      parentEn: parentEn.trim(),
      parentAr: parentAr.trim(),
      subEn: subEn.trim(),
      subAr: subAr.trim(),
    })
    onClose()
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="presentation"
      aria-labelledby={`${dialogId}-title`}
    >
      <button
        type="button"
        tabIndex={-1}
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={`${adminModalShell} max-w-lg`}
      >
        <div className={adminModalHeader}>
          <h2 id={`${dialogId}-title`} className={adminModalTitle}>
            {editing ? 'Edit category' : 'Add category'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
            aria-label="Close"
          >
            <X className="size-4" strokeWidth={2} />
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          className={`${adminModalBody} space-y-3`}
        >
          <div>
            <label htmlFor={`${dialogId}-parent-en`} className={adminFieldLabel}>
              Parent category
            </label>
            <input
              id={`${dialogId}-parent-en`}
              list={datalistId}
              value={parentEn}
              onChange={(e) => setParentEn(e.target.value)}
              className={adminField}
              dir="auto"
              placeholder="e.g. Brakes (existing or new)"
              autoComplete="off"
            />
            <datalist id={datalistId}>
              {parentOptions.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>
          </div>
          <div>
            <label htmlFor={`${dialogId}-parent-ar`} className={adminFieldLabel}>
              Parent category — Arabic name
            </label>
            <input
              id={`${dialogId}-parent-ar`}
              value={parentAr}
              onChange={(e) => setParentAr(e.target.value)}
              className={adminField}
              dir="rtl"
              placeholder="مثال: الفرامل"
              autoComplete="off"
            />
          </div>
          <div>
            <label htmlFor={`${dialogId}-sub-en`} className={adminFieldLabel}>
              Sub-category (optional)
            </label>
            <input
              id={`${dialogId}-sub-en`}
              value={subEn}
              onChange={(e) => setSubEn(e.target.value)}
              className={adminField}
              dir="auto"
              placeholder="Leave blank for parent-only"
              autoComplete="off"
            />
          </div>
          <div>
            <label htmlFor={`${dialogId}-sub-ar`} className={adminFieldLabel}>
              Sub-category — Arabic name (optional)
            </label>
            <input
              id={`${dialogId}-sub-ar`}
              value={subAr}
              onChange={(e) => setSubAr(e.target.value)}
              className={adminField}
              dir="rtl"
              placeholder="Optional if no sub-category"
              autoComplete="off"
            />
          </div>
          <p className="text-[10px] leading-snug text-zinc-500">
            Reuse an existing parent English name from suggestions, or type a
            new one. Sub-category fields can be left empty to add a parent group
            only.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-admin-navy px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-admin-navy/90"
            >
              <Plus className="size-3.5" strokeWidth={2} aria-hidden />
              {editing ? 'Save changes' : 'Add category'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-[13px] font-medium text-zinc-700 shadow-sm hover:bg-zinc-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
