import { defineStore } from 'pinia'

export interface Transaction {
  id: number
  date: string
  type: 'income' | 'expense'
  category: string
  amount: number
  comment?: string
}

export const useTransactionStore = defineStore('transaction', {
  state: () => ({
    transactions: [] as Transaction[],
  }),
  getters: {
    totalIncome: (state) =>
      state.transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0),
    totalExpense: (state) =>
      state.transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0),
    balance(): number {
      return this.totalIncome - this.totalExpense
    },
  },
  actions: {
    loadFromStorage() {
      const data = localStorage.getItem('transactions')
      if (data) this.transactions = JSON.parse(data)
    },
    saveToStorage() {
      localStorage.setItem('transactions', JSON.stringify(this.transactions))
    },
    add(transaction: Transaction) {
      this.transactions.push(transaction)
      this.saveToStorage()
    },
    update(id: number, updated: Transaction) {
      const index = this.transactions.findIndex(t => t.id === id)
      if (index !== -1) {
        this.transactions[index] = updated
        this.saveToStorage()
      }
    },
    remove(id: number) {
      this.transactions = this.transactions.filter(t => t.id !== id)
      this.saveToStorage()
    },
  },
})
