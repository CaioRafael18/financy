import { CircleArrowDown, CircleArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { type Transaction, useCategories, useSaveTransaction } from '@/lib/financy'
import { Tabs, TabsList, TabsTrigger } from './ui/tabs'

export function TransactionDialog({
  open,
  onOpenChange,
  transaction,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  transaction?: Transaction | null
}) {
  const { data: categories = [] } = useCategories()
  const save = useSaveTransaction()

  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<'income' | 'expense'>('expense')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [categoryId, setCategoryId] = useState<string>('')

  useEffect(() => {
    if (!open) return
    setTitle(transaction?.title ?? '')
    setAmount(transaction ? String(transaction.amount) : '')
    setType(transaction?.type ?? 'expense')
    setDate((transaction?.date ?? new Date().toISOString()).slice(0, 10))
    setCategoryId(transaction?.categoryId ?? categories[0]?.id ?? '')
  }, [open, transaction, categories])

  useEffect(() => {
    if (categoryId || !categories.length) return
    setCategoryId(categories[0].id)
  }, [categories, categoryId])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const value = Number(amount.replace(',', '.'))
    if (!Number.isFinite(value) || value <= 0) {
      toast.error('Informe um valor válido.')
      return
    }

    if (!categoryId) {
      toast.error('Selecione uma categoria.')
      return
    }

    try {
      await save.mutateAsync({
        ...(transaction ? { id: transaction.id } : {}),
        title,
        amount: value,
        type,
        date,
        categoryId,
      })
      toast.success(transaction ? 'Transação atualizada' : 'Transação criada')
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">
            {transaction ? 'Editar transação' : 'Nova transação'}
          </DialogTitle>
          <DialogDescription>Registre sua despesa ou receita</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Tabs
            value={type}
            onValueChange={(value) => setType(value as 'income' | 'expense')}
            className="w-full"
          >
            <TabsList className="grid h-11 w-full grid-cols-2 border border-gray-200 bg-zinc-50">
              <TabsTrigger
                value="expense"
                className="gap-2 rounded-md text-sm font-medium text-muted-foreground hover:cursor-pointer transition-colors
        data-[state=active]:border
        data-[state=active]:border-red-500
        data-[state=active]:bg-red-50
        data-[state=active]:text-red-700"
              >
                <CircleArrowDown className="size-4" />
                Despesa
              </TabsTrigger>

              <TabsTrigger
                value="income"
                className="gap-2 rounded-md text-sm font-medium text-muted-foreground hover:cursor-pointer transition-colors
        data-[state=active]:border
        data-[state=active]:border-green-500
        data-[state=active]:bg-green-50
        data-[state=active]:text-green-700"
              >
                <CircleArrowUp className="size-4" />
                Receita
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="space-y-2">
            <Label htmlFor="title">Descrição</Label>
            <Input
              id="title"
              placeholder="Ex. Almoço no restaurante"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="date">Data</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Valor</Label>
              <Input
                id="amount"
                inputMode="decimal"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2 ">
            <Label>Categoria</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Salvar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
