import { type FormEvent, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { type Category, useSaveCategory } from '@/lib/financy'
import { cn } from '@/lib/utils'
import { CATEGORY_ICON_OPTIONS, normalizeCategoryColor } from '@/utils/category-appearance'

const PICKER_COLORS = [
  '#4DAE67',
  '#4B6DE6',
  '#7E3CE1',
  '#C63D7A',
  '#C73B30',
  '#D86A12',
  '#C89310',
] as const

export function CategoryDialog({
  open,
  onOpenChange,
  category,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  category?: Category | null
}) {
  const save = useSaveCategory()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [selectedIcon, setSelectedIcon] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')

  useEffect(() => {
    if (!open) return
    setName(category?.name ?? '')
    setDescription(category?.description ?? '')
    setSelectedColor(normalizeCategoryColor(category?.color ?? ''))
    setSelectedIcon(category?.icon ?? '')
  }, [open, category])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    try {
      await save.mutateAsync({
        ...(category ? { id: category.id } : {}),
        name: name.trim(),
        description: description.trim() ? description.trim() : null,
        color: normalizeCategoryColor(selectedColor),
        icon: selectedIcon,
      })
      toast.success(category ? 'Categoria atualizada' : 'Categoria criada')
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-160 rounded-2xl border-[#E5E7EB] p-5 sm:p-6">
        <DialogHeader className="gap-1">
          <DialogTitle className="font-display text-2xl font-semibold text-[#111827]">
            {category ? 'Editar categoria' : 'Nova categoria'}
          </DialogTitle>
          <DialogDescription className="text-[15px] text-[#6B7280]">
            Organize suas transações com categorias
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2.5">
            <Label htmlFor="cat-name" className="text-sm font-medium text-[#374151]">
              Título
            </Label>
            <Input
              id="cat-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Ex. Alimentação"
              className="h-11 rounded-lg border-[#D8DEE8] text-base placeholder:text-[#9CA3AF]"
            />
          </div>

          <div className="space-y-2.5">
            <Label htmlFor="cat-description" className="text-sm font-medium text-[#374151]">
              Descrição
            </Label>
            <Input
              id="cat-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descrição da categoria"
              className="h-11 rounded-lg border-[#D8DEE8] text-base placeholder:text-[#9CA3AF]"
            />
            <p className="text-xs text-[#6B7280]">Opcional</p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-medium text-[#374151]">Ícone</p>
            <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
              {CATEGORY_ICON_OPTIONS.map(({ id, Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-label={`Selecionar ícone ${id}`}
                  onClick={() => setSelectedIcon(id)}
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-lg border text-[#6B7280] transition-colors hover:bg-[#F9FAFB] hover:text-[#374151] hover:cursor-pointer',
                    selectedIcon === id
                      ? 'border-[#9CA3AF] bg-[#F3F4F6] text-[#374151]'
                      : 'border-[#D8DEE8]',
                  )}
                >
                  <Icon className="size-5" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-medium text-[#374151]">Cor</p>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {PICKER_COLORS.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  aria-label={`Selecionar cor ${swatch}`}
                  onClick={() => setSelectedColor(swatch)}
                  className={cn(
                    'h-8 w-11 rounded-md border p-0.5 transition-shadow hover:shadow-sm hover:cursor-pointer',
                    selectedColor.toLowerCase() === swatch.toLowerCase()
                      ? 'border-[#1F2937] shadow-[0_0_0_2px_rgba(255,255,255,1)]'
                      : 'border-[#D1D5DB]',
                  )}
                >
                  <span
                    className="block h-full w-full rounded-[5px]"
                    style={{ backgroundColor: swatch }}
                  />
                </button>
              ))}
            </div>
          </div>

          <Button
            type="submit"
            disabled={!name.trim() || save.isPending}
            className="h-11 w-full rounded-lg bg-[#3B7346] text-base font-semibold text-white hover:bg-[#2F5E39] disabled:opacity-70"
          >
            {save.isPending ? 'Salvando...' : 'Salvar'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
