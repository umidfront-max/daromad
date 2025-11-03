// src/services/transactionService.ts
import { useStorage } from '@vueuse/core'
import type { Transaction } from '@/stores/transactionStore'
export const _transactionList = useStorage('transaction', [])

const STORAGE_KEY = 'transactions'

export function loadTransactions(): Transaction[] {
   const data = localStorage.getItem(STORAGE_KEY)
   return data ? JSON.parse(data) : []
}

export function saveTransactions(data: Transaction[]) {
   localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function clearTransactions() {
   localStorage.removeItem(STORAGE_KEY)
}
