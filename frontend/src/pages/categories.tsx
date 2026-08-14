import { ArrowDownUp, Plus, SquarePen, Tag, Trash } from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { CategoryDialog } from '@/components/category-dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { type Category, useCategories, useDeleteCategory, useTransactions } from '@/lib/financy'
import { getCategoryIcon, getCategoryPalette } from '@/utils/category-appearance'

export function Categories() {
  const { data: categories = [], isLoading } = useCategories()
  const { data: transactions = [] } = useTransactions()
  const remove = useDeleteCategory()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)

  const transactionCountByCategory = useMemo(() => {
    const map = new Map<string, number>()
    for (const transaction of transactions) {
      map.set(transaction.categoryId, (map.get(transaction.categoryId) ?? 0) + 1)
    }
    return map
  }, [transactions])

  const mostUsedCategory = useMemo(() => {
    if (categories.length === 0) return null

    return categories.reduce((currentMostUsed, category) => {
      const currentCount = transactionCountByCategory.get(category.id) ?? 0
      const mostUsedCount = transactionCountByCategory.get(currentMostUsed.id) ?? 0
      return currentCount > mostUsedCount ? category : currentMostUsed
    }, categories[0])
  }, [categories, transactionCountByCategory])

  function itemLabel(count: number) {
    return `${count} ${count === 1 ? 'item' : 'itens'}`
  }

  async function handleDelete(id: string) {
    try {
      await remove.mutateAsync(id)
      toast.success('Categoria removida')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao remover')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">Categorias</h1>
          <p className="text-sm text-muted-foreground">Organize suas transações por categorias</p>
        </div>
        <Button
          className="h-10 rounded-lg bg-[#2F6D45] px-4 text-white hover:bg-[#255C39]"
          onClick={() => {
            setEditing(null)
            setOpen(true)
          }}
        >
          <Plus className="size-4" /> Nova categoria
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 flex gap-3">
          <div className="flex items-start gap-3 mt-3">
            <Tag className="size-6 text-gray-700" />
          </div>
          <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase flex flex-col gap-1">
            <span className="text-3xl font-semibold leading-none text-gray-800 text-bold">
              {categories.length}
            </span>
            Total de categorias
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 flex gap-3">
          <div className="flex items-start gap-3 mt-3">
            <ArrowDownUp className="size-6 text-[#7E22CE]" />
          </div>
          <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase flex flex-col gap-1">
            <span className="text-3xl font-semibold leading-none text-gray-800 text-bold">
              {transactions.length}
            </span>
            Total de transações
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 flex gap-3">
          <div className="flex items-start gap-3 mt-3">
            {mostUsedCategory ? (
              (() => {
                const Icon = getCategoryIcon(mostUsedCategory.icon)
                const palette = getCategoryPalette(mostUsedCategory.color)
                return <Icon className="size-6" style={{ color: palette.solid }} />
              })()
            ) : (
              <Tag className="size-6 text-[#64748B]" />
            )}
          </div>
          <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-muted-foreground flex flex-col gap-1">
            <span className="text-3xl font-semibold leading-none text-gray-800 text-bold">
              {mostUsedCategory?.name ?? '-'}
            </span>
            CATEGORIA MAIS UTILIZADA
          </p>
        </div>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Carregando...</p>
      ) : categories.length === 0 ? (
        <p className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          Você ainda não criou categorias.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((c) => {
            const palette = getCategoryPalette(c.color)
            const Icon = getCategoryIcon(c.icon)
            const transactionCount = transactionCountByCategory.get(c.id) ?? 0

            return (
              <div key={c.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div
                    className="flex size-8 items-center justify-center rounded-lg"
                    style={{ backgroundColor: palette.soft }}
                  >
                    <Icon className="size-4" style={{ color: palette.solid }} />
                  </div>

                  <div className="flex justify-end gap-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          aria-label="Excluir"
                          variant="ghost"
                          size="icon-sm"
                          className="border border-[#FCA5A5] text-[#EF4444] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                        >
                          <Trash className="size-3.5" />
                        </Button>
                      </AlertDialogTrigger>

                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Excluir transação?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Essa ação removerá permanentemente a transação
                            <strong> {c.name}</strong>.
                          </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction
                            variant="destructive"
                            onClick={() => handleDelete(c.id)}
                          >
                            Excluir
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>

                    <Button
                      aria-label="Editar"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => {
                        setEditing(c)
                        setOpen(true)
                      }}
                      className="border border-border text-muted-foreground hover:bg-secondary"
                    >
                      <SquarePen className="size-3.5 text-gray-700" />
                    </Button>
                  </div>
                </div>

                <h3 className="truncate text-lg font-semibold text-foreground">{c.name}</h3>
                <p className="mt-1 min-h-11 text-sm leading-relaxed text-muted-foreground">
                  {c.description?.trim() || 'Sem descrição informada para esta categoria'}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ backgroundColor: palette.soft, color: palette.solid }}
                  >
                    {c.name}
                  </span>

                  <span className="text-sm text-muted-foreground">
                    {itemLabel(transactionCount)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <CategoryDialog open={open} onOpenChange={setOpen} category={editing} />
    </div>
  )
}
