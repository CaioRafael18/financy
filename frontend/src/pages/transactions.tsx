import { CircleArrowDown, CircleArrowUp, Plus, Search, SquarePen, Trash } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { PaginationControls } from '@/components/pagination-controls'
import { TransactionDialog } from '@/components/transaction-dialog'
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  type Transaction,
  type TransactionType,
  useCategories,
  useDeleteTransaction,
  useTransactions,
} from '@/lib/financy'
import { cn } from '@/lib/utils'
import { getCategoryIcon, getCategoryPalette } from '@/utils/category-appearance'
import { formatCurrency } from '@/utils/format-currency'
import { formatDate } from '@/utils/format-date'

export function Transactions() {
  const pageSize = 8
  const { data: transactions = [], isLoading } = useTransactions()
  const { data: categories = [] } = useCategories()
  const remove = useDeleteTransaction()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const catMap = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories])
  const filtered = transactions.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [period, setPeriod] = useState('all')

  const periodOptions = useMemo(() => {
    const map = new Map<string, string>()
    for (const transaction of transactions) {
      const date = new Date(transaction.date)
      if (Number.isNaN(date.getTime())) continue
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      const label = date.toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric',
      })
      map.set(key, label)
    }

    return Array.from(map.entries()).sort(([a], [b]) => (a < b ? 1 : -1))
  }, [transactions])

  const filteredByAll = filtered.filter((t) => {
    if (typeFilter !== 'all' && t.type !== typeFilter) return false
    if (categoryFilter !== 'all' && t.categoryId !== categoryFilter) return false
    if (period !== 'all' && !t.date.startsWith(period)) return false
    return true
  })

  const totalResults = filteredByAll.length
  const pageCount = Math.max(1, Math.ceil(totalResults / pageSize))
  const safePage = Math.min(page, pageCount)
  const paginatedTransactions = filteredByAll.slice((safePage - 1) * pageSize, safePage * pageSize)
  const rangeStart = totalResults === 0 ? 0 : (safePage - 1) * pageSize + 1
  const rangeEnd = totalResults === 0 ? 0 : Math.min(safePage * pageSize, totalResults)

  useEffect(() => {
    setPage(1)
  }, [search, typeFilter, categoryFilter, period])

  useEffect(() => {
    if (page > pageCount) {
      setPage(pageCount)
    }
  }, [page, pageCount])

  async function handleDelete(id: string) {
    try {
      await remove.mutateAsync(id)
      toast.success('Transação removida')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao remover')
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold">Transações</h1>
          <p className="text-sm text-muted-foreground">Gerencie suas entradas e saídas</p>
        </div>
        <Button
          onClick={() => {
            setEditing(null)
            setOpen(true)
          }}
        >
          <Plus className="size-4" /> Nova transação
        </Button>
      </div>

      <div className="mt-6">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-card p-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Label className="text-gray-700">Buscar</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                placeholder="Buscar por descrição"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-card pl-10"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-gray-700">Tipo</Label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="income">Entrada</SelectItem>
                <SelectItem value="expense">Saída</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-gray-700">Categoria</Label>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>

                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-gray-700">Período</Label>

            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Período" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {periodOptions.map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-gray-500 pl-6">DESCRIÇÃO</TableHead>
              <TableHead className="text-gray-500 pl-7">DATA</TableHead>
              <TableHead className="text-gray-500 text-center">CATEGORIA</TableHead>
              <TableHead className="text-gray-500 text-center">TIPO</TableHead>
              <TableHead className="text-right text-gray-500">VALOR</TableHead>
              <TableHead className="text-right text-gray-500 pr-6">AÇÕES</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-sm text-muted-foreground">
                  Carregando...
                </TableCell>
              </TableRow>
            ) : filteredByAll.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                  Nenhuma transação encontrada.
                </TableCell>
              </TableRow>
            ) : (
              paginatedTransactions.map((t) => {
                const cat = catMap.get(t.categoryId)
                const palette = getCategoryPalette(cat?.color)
                const Icon = getCategoryIcon(cat?.icon)

                return (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium pl-6">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-md"
                          style={{ backgroundColor: palette.soft }}
                        >
                          <Icon className="size-4" style={{ color: palette.solid }} />
                        </div>
                        <span className="max-w-60 truncate">{t.title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(t.date)}</TableCell>
                    <TableCell className="text-center">
                      {cat ? (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
                          style={{ backgroundColor: palette.soft, color: palette.solid }}
                        >
                          <Icon className="size-3.5" />
                          {cat.name}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Sem categoria</span>
                      )}
                    </TableCell>
                    <TableCell className="flex items-center gap-2 text-center justify-center">
                      <span
                        className={cn(
                          'flex items-center',
                          t.type === 'income' ? 'text-success' : 'text-destructive',
                        )}
                      >
                        {t.type === 'income' ? (
                          <CircleArrowUp className="size-4" />
                        ) : (
                          <CircleArrowDown className="size-4" />
                        )}
                      </span>
                      <span className={t.type === 'income' ? 'text-[#15803D]' : 'text-[#B91C1C]'}>
                        {t.type === 'income' ? 'Entrada' : 'Saída'}
                      </span>
                    </TableCell>
                    <TableCell className="text-right font-semibold">
                      <span className="text-sm font-semibold">
                        {t.type === 'income' ? '+' : '-'} {formatCurrency(Number(t.amount))}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2 pr-3">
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
                                <strong> {t.title}</strong>.
                              </AlertDialogDescription>
                            </AlertDialogHeader>

                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                variant="destructive"
                                onClick={() => handleDelete(t.id)}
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
                            setEditing(t)
                            setOpen(true)
                          }}
                          className="border border-border text-muted-foreground hover:bg-secondary"
                        >
                          <SquarePen className="size-3.5 text-gray-700" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>

        {!isLoading && (
          <div className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground w-40">
              {rangeStart} a {rangeEnd} | {totalResults} resultados
            </p>

            <PaginationControls page={safePage} pageCount={pageCount} onPageChange={setPage} />
          </div>
        )}
      </div>

      <TransactionDialog open={open} onOpenChange={setOpen} transaction={editing} />
    </div>
  )
}
