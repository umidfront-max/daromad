<template>
  <a-card title="Oylar bo‘yicha daromad va xarajatlar">
    <Bar v-if="chartData" :data="chartData" :options="chartOptions" height="300" />
  </a-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTransactionStore } from '@/stores/transactionStore'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'
import { Bar } from 'vue-chartjs'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const store = useTransactionStore()

// 🗓️ Oylik daromad va xarajatlarni hisoblash
const monthlyData = computed(() => {
  const result: Record<string, { income: number; expense: number }> = {}

  store.transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString('default', { month: 'short', year: 'numeric' })
    if (!result[month]) result[month] = { income: 0, expense: 0 }
    if (t.type === 'income') result[month].income += t.amount
    else result[month].expense += t.amount
  })

  const labels = Object.keys(result)
  const income = labels.map((m) => result[m].income)
  const expense = labels.map((m) => result[m].expense)

  return { labels, income, expense }
})

// 📊 Chart ma’lumotlari
const chartData = computed(() => ({
  labels: monthlyData.value.labels,
  datasets: [
    {
      label: 'Daromad',
      backgroundColor: '#3f8600',
      data: monthlyData.value.income,
    },
    {
      label: 'Xarajat',
      backgroundColor: '#cf1322',
      data: monthlyData.value.expense,
    },
  ],
}))

// ⚙️ Chart sozlamalari
const chartOptions = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom' as const },
    title: {
      display: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
    },
  },
}
</script>

<style scoped>
canvas {
  max-height: 300px;
}
</style>
