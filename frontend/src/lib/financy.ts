import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apolloClient } from '@/lib/apollo'
import { CREATE_CATEGORY } from '@/lib/graphql/mutations/create-category'
import { CREATE_TRANSACTION } from '@/lib/graphql/mutations/create-transaction'
import { DELETE_CATEGORY } from '@/lib/graphql/mutations/delete-category'
import { DELETE_TRANSACTION } from '@/lib/graphql/mutations/delete-transaction'
import { UPDATE_CATEGORY } from '@/lib/graphql/mutations/update-category'
import { UPDATE_TRANSACTION } from '@/lib/graphql/mutations/update-transaction'
import { CATEGORIES } from '@/lib/graphql/queries/categories'
import { TRANSACTIONS } from '@/lib/graphql/queries/transactions'
import { normalizeCategoryColor } from '@/utils/category-appearance'

type ApiCategory = {
  id: string
  name: string
  description?: string | null
  color?: string | null
  icon?: string | null
  createdAt: string
  updatedAt: string
}

type ApiTransactionType = 'INCOME' | 'EXPENSE'

type ApiTransaction = {
  id: string
  title: string
  amount: string
  type: ApiTransactionType
  date: string
  categoryId: string
  createdAt: string
  updatedAt: string
}

export type Category = {
  id: string
  name: string
  description?: string | null
  color: string
  icon: string
  createdAt: string
  updatedAt: string
}

export type TransactionType = 'income' | 'expense'

export type Transaction = {
  id: string
  title: string
  amount: number
  type: TransactionType
  date: string
  categoryId: string
  createdAt: string
  updatedAt: string
}

type SaveCategoryInput = {
  id?: string
  name: string
  description?: string | null
  color: string
  icon: string
}

type SaveTransactionInput = {
  id?: string
  title: string
  amount: number
  type: TransactionType
  date: string
  categoryId: string
}

const QUERY_KEYS = {
  categories: ['categories'] as const,
  transactions: ['transactions'] as const,
}

function mapCategory(apiCategory: ApiCategory): Category {
  return {
    id: apiCategory.id,
    name: apiCategory.name,
    description: apiCategory.description ?? null,
    color: normalizeCategoryColor(apiCategory.color),
    icon: apiCategory.icon ?? '',
    createdAt: apiCategory.createdAt,
    updatedAt: apiCategory.updatedAt,
  }
}

function mapTransactionType(type: ApiTransactionType): TransactionType {
  return type === 'INCOME' ? 'income' : 'expense'
}

function mapApiTransaction(transaction: ApiTransaction): Transaction {
  return {
    id: transaction.id,
    title: transaction.title,
    amount: Number(transaction.amount),
    type: mapTransactionType(transaction.type),
    date: transaction.date,
    categoryId: transaction.categoryId,
    createdAt: transaction.createdAt,
    updatedAt: transaction.updatedAt,
  }
}

function mapMutationType(type: TransactionType): ApiTransactionType {
  return type === 'income' ? 'INCOME' : 'EXPENSE'
}

export function useCategories() {
  return useQuery({
    queryKey: QUERY_KEYS.categories,
    queryFn: async () => {
      const { data } = await apolloClient.query<{ categories: ApiCategory[] }>({
        query: CATEGORIES,
        fetchPolicy: 'network-only',
      })
      return (data?.categories ?? []).map(mapCategory)
    },
  })
}

export function useTransactions() {
  return useQuery({
    queryKey: QUERY_KEYS.transactions,
    queryFn: async () => {
      const { data } = await apolloClient.query<{ transactions: ApiTransaction[] }>({
        query: TRANSACTIONS,
        fetchPolicy: 'network-only',
      })
      return (data?.transactions ?? []).map(mapApiTransaction)
    },
  })
}

export function useSaveCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: SaveCategoryInput) => {
      if (input.id) {
        const { data } = await apolloClient.mutate<
          { updateCategory: ApiCategory },
          {
            data: {
              id: string
              name?: string
              description?: string | null
              color?: string
              icon?: string
            }
          }
        >({
          mutation: UPDATE_CATEGORY,
          variables: {
            data: {
              id: input.id,
              name: input.name,
              description: input.description ?? null,
              color: normalizeCategoryColor(input.color),
              icon: input.icon,
            },
          },
        })
        return data?.updateCategory ? mapCategory(data.updateCategory) : null
      }

      const { data } = await apolloClient.mutate<
        { createCategory: ApiCategory },
        { data: { name: string; description?: string | null; color?: string; icon?: string } }
      >({
        mutation: CREATE_CATEGORY,
        variables: {
          data: {
            name: input.name,
            description: input.description ?? null,
            color: normalizeCategoryColor(input.color),
            icon: input.icon,
          },
        },
      })
      return data?.createCategory ? mapCategory(data.createCategory) : null
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.categories })
    },
  })
}

export function useDeleteCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await apolloClient.mutate({
        mutation: DELETE_CATEGORY,
        variables: { id },
      })
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.categories }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.transactions }),
      ])
    },
  })
}

export function useSaveTransaction() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: SaveTransactionInput) => {
      const payload = {
        title: input.title,
        amount: input.amount.toString(),
        type: mapMutationType(input.type),
        date: input.date,
        categoryId: input.categoryId,
      }

      if (input.id) {
        const { data } = await apolloClient.mutate<
          { updateTransaction: ApiTransaction },
          {
            data: {
              id: string
              title?: string
              amount?: string
              type?: ApiTransactionType
              date?: string
              categoryId?: string
            }
          }
        >({
          mutation: UPDATE_TRANSACTION,
          variables: {
            data: {
              id: input.id,
              ...payload,
            },
          },
        })
        return data?.updateTransaction ? mapApiTransaction(data.updateTransaction) : null
      }

      const { data } = await apolloClient.mutate<
        { createTransaction: ApiTransaction },
        {
          data: {
            title: string
            amount: string
            type: ApiTransactionType
            date: string
            categoryId: string
          }
        }
      >({
        mutation: CREATE_TRANSACTION,
        variables: {
          data: payload,
        },
      })
      return data?.createTransaction ? mapApiTransaction(data.createTransaction) : null
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.transactions }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.categories }),
      ])
    },
  })
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await apolloClient.mutate({
        mutation: DELETE_TRANSACTION,
        variables: { id },
      })
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.transactions }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.categories }),
      ])
    },
  })
}
