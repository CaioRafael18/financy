import { gql } from '@apollo/client'

export const TRANSACTIONS = gql`
  query Transactions {
    transactions {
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
