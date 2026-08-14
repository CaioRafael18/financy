import { gql } from '@apollo/client'

export const UPDATE_TRANSACTION = gql`
  mutation UpdateTransaction($data: UpdateTransactionInput!) {
    updateTransaction(data: $data) {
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
