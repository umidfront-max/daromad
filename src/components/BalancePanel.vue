<template>
  <div class="balance-panel">
    <!-- Daromad -->
    <a-card class="balance-card" bordered>
      <a-statistic
        title="Daromad"
        :value="store.totalIncome"
        :precision="2"
        prefix="💰"
        value-style="{ color: '#3f8600' }"
      />
    </a-card>

    <!-- Xarajat -->
    <a-card class="balance-card" bordered>
      <a-statistic
        title="Xarajat"
        :value="store.totalExpense"
        :precision="2"
        prefix="💸"
        value-style="{ color: '#cf1322' }"
      />
    </a-card>

    <!-- Balans -->
    <a-card class="balance-card" bordered>
      <a-statistic
        title="Balans"
        :value="store.balance"
        :precision="2"
        prefix="⚖️"
        :value-style="{ color: store.balance >= 0 ? '#3f8600' : '#cf1322' }"
      />
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { useTransactionStore } from '@/stores/transactionStore'

const store = useTransactionStore()
store.loadFromStorage() // localStorage’dan ma’lumotlarni yuklash
</script>

<style scoped>
.balance-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

.balance-card {
  text-align: center;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
</style>
