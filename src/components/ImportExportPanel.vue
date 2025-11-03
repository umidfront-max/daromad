<template>
  <a-card title="Import / Export JSON" class="mt-4">
    <div style="display: flex; gap: 10px">
      <a-upload :before-upload="handleImport" :show-upload-list="false">
        <a-button type="primary">Import JSON</a-button>
      </a-upload>

      <a-button @click="handleExport" type="default">Export JSON</a-button>
    </div>
  </a-card>
</template>

<script setup lang="ts">
import { useTransactionStore } from '@/stores/transactionStore'
import { notification } from 'ant-design-vue'

const store = useTransactionStore()

// 📥 Import JSON
function handleImport(file: File) {
  const reader = new FileReader()
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target?.result as string)
      if (Array.isArray(data)) {
        store.transactions = data
        store.saveToLocalStorage()
        notification.success({
          message: 'Import muvaffaqiyatli!',
          description: `${data.length} ta yozuv yuklandi.`,
        })
      } else {
        throw new Error('Noto‘g‘ri fayl formati')
      }
    } catch (error) {
      notification.error({
        message: 'Importda xatolik',
        description: (error as Error).message,
      })
    }
  }
  reader.readAsText(file)
  return false // upload’ni to‘xtatish (manual)
}

// 📤 Export JSON
function handleExport() {
  const dataStr = JSON.stringify(store.transactions, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.json'
  a.click()

  URL.revokeObjectURL(url)
  notification.success({
    message: 'Eksport bajarildi!',
    description: 'transactions.json fayli yuklab olindi.',
  })
}
</script>

<style scoped>
.mt-4 {
  margin-top: 16px;
}
</style>
