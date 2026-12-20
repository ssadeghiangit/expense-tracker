function transactionReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return [...state, action.payload]

    case 'DELETE_TRANSACTION':
      return state.filter((transaction) => transaction.id !== action.payload)

    case 'EDIT_TRANSACTION':
      return state.map((transaction) =>
        transaction.id === action.payload.id
          ? { ...transaction, ...action.payload.updates }
          : transaction,
      )

    default:
      return state
  }
}

export default transactionReducer
