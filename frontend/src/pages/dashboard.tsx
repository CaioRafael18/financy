import { ChevronRight, CircleArrowDown, CircleArrowUp, Plus, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TransactionDialog } from '@/components/transaction-dialog'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table'
import { useCategories, useTransactions } from '@/lib/financy'
import { cn } from '@/lib/utils'
import { getCategoryIcon, getCategoryPalette } from '@/utils/category-appearance'
import { formatCurrency } from '@/utils/format-currency'
import { formatDate } from '@/utils/format-date'

export function Dashboard() {
  const { data: categories = [], isLoading: loadingCategories } = useCategories()
  const { data: transactions = [], isLoading: loadingTransactions } = useTransactions()
  const [open, setOpen] = useState(false)

  const categoryName = (id: string) => categories.find((c) => c.id === id) ?? null

  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const monthTransactions = transactions.filter((transaction) => {
    const date = new Date(transaction.date)

    return date.getMonth() === currentMonth && date.getFullYear() === currentYear
  })

  const totals = {
    income: monthTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),

    expense: monthTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),

    balance: transactions.reduce((sum, t) => {
      return t.type === 'income' ? sum + t.amount : sum - t.amount
    }, 0),
  }

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  const categorySummary = categories
    .map((category) => {
      const items = transactions.filter((t) => t.categoryId === category.id)

      const total = items.reduce((sum, current) => sum + current.amount, 0)

      return {
        ...category,
        items: items.length,
        total,
      }
    })
    .sort((a, b) => b.total - a.total)

  const isLoading = loadingCategories || loadingTransactions

  return (
    <div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <SummaryCard
          label="SALDO TOTAL"
          value={totals.balance}
          icon={<Wallet className="size-5" />}
          accent="text-violet-800"
        />
        <SummaryCard
          label="RECEITAS DO MÊS"
          value={totals.income}
          icon={<CircleArrowUp className="size-5" />}
          accent="text-success"
        />
        <SummaryCard
          label="DESPESAS DO MÊS"
          value={totals.expense}
          icon={<CircleArrowDown className="size-5" />}
          accent="text-destructive"
        />
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="font-display text-sm font-medium text-gray-500">TRANSAÇÕES RECENTES</h2>
            <Link
              to="/transactions"
              className="text-sm flex items-center font-medium text-primary hover:underline"
            >
              Ver todas
              <ChevronRight className="size-4" />
            </Link>
          </div>
          {isLoading ? (
            <p className="px-6 py-8 text-sm text-muted-foreground">Carregando...</p>
          ) : recent.length === 0 ? (
            <p className="px-6 py-8 text-sm text-muted-foreground">
              Nenhuma transação ainda. Comece adicionando uma em Transações.
            </p>
          ) : (
            <Table>
              <colgroup>
                <col />
                <col className="w-20" />
                <col className="w-45" />
              </colgroup>
              <TableBody>
                {recent.map((t) => {
                  const cat = categoryName(t.categoryId)
                  const palette = getCategoryPalette(cat?.color)
                  const Icon = getCategoryIcon(cat?.icon)

                  return (
                    <TableRow key={t.id} className="mx-0">
                      <TableCell className="font-medium px-6 mx-0">
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-md"
                            style={{ backgroundColor: palette.soft }}
                          >
                            <Icon className="size-4" style={{ color: palette.solid }} />
                          </div>
                          <div className="flex flex-col items-start">
                            <span className="max-w-55 truncate">{t.title}</span>
                            <span className="text-muted-foreground">{formatDate(t.date)}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        {cat ? (
                          <span
                            className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                            style={{ backgroundColor: palette.soft, color: palette.solid }}
                          >
                            {cat.name}
                          </span>
                        ) : (
                          <span className="text-sm text-muted-foreground">Sem categoria</span>
                        )}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-2 pr-4">
                          <span className="text-sm font-semibold">
                            {t.type === 'income' ? '+' : '-'} {formatCurrency(Number(t.amount))}
                          </span>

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
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}

          <div className="flex justify-center border-t border-border px-6 py-4">
            <Link
              to="/transactions"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              <Plus className="size-4" /> Nova transação
            </Link>
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-card pb-5">
          <div className="flex items-center justify-between p-5">
            <h3 className="text-sm font-medium text-muted-foreground">CATEGORIAS</h3>

            <Link
              to="/categories"
              className="flex items-center text-sm font-medium text-primary hover:underline"
            >
              Gerenciar
              <ChevronRight className="size-4" />
            </Link>
          </div>

          <Separator />

          <ul className="mt-4 space-y-3 px-5 py-2">
            {categorySummary.map((c) => {
              const palette = getCategoryPalette(c.color)
              const Icon = getCategoryIcon(c.icon)

              return (
                <li key={c.id} className="flex items-center justify-between gap-4">
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium"
                    style={{ backgroundColor: palette.soft, color: palette.solid }}
                  >
                    <Icon className="size-4" />
                    {c.name}
                  </span>

                  <div className="flex shrink-0 items-center">
                    <span className="w-16 text-right text-sm text-muted-foreground">
                      {c.items} itens
                    </span>

                    <span className="w-28 text-right text-sm font-medium">
                      {formatCurrency(c.total)}
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        </aside>
      </div>

      <TransactionDialog open={open} onOpenChange={setOpen} />
    </div>
  )
}

function SummaryCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string
  value: number
  icon: React.ReactNode
  accent: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-3">
        <span className={accent}>{icon}</span>
        <span className="text-sm text-muted-foreground font-medium">{label}</span>
      </div>
      <p className="font-display mt-3 text-2xl font-bold text-foreground">
        {formatCurrency(value)}
      </p>
    </div>
  )
}
