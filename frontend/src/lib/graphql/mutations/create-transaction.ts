import { gql } from '@apollo/client'

export const CREATE_TRANSACTION = gql`
  mutation CreateTransaction($data: CreateTransactionInput!) {
    createTransaction(data: $data) {
      id
      title
      amount
      type
      date
      categoryId
      createdAt
      updatedAt
    }
  }
`
