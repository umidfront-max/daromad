<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { Chart, registerables } from 'chart.js'

import { _transactionList } from '@/services/transactionService'
Chart.register(...registerables)

const chartCanvas = ref<HTMLCanvasElement | null>(null)
let chart: Chart | null = null

// 🧮 Oylik daromad va xarajatlarni hisoblash
function getMonthlyData() {
  const months: Record<string, { income: number; expense: number }> = {}

  _transactionList.value.forEach((t) => {
    const date = new Date(t.date)
    const key = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`

    if (!months[key]) months[key] = { income: 0, expense: 0 }

    if (t.type === 'income') months[key].income += t.amount
    else months[key].expense += t.amount
  })

  return {
    labels: Object.keys(months),
    income: Object.values(months).map((m) => m.income),
    expense: Object.values(months).map((m) => m.expense),
  }
}

// 📈 Diagramma chizish
function renderChart() {
  const data = getMonthlyData()

  if (chart) chart.destroy()
  chart = new Chart(chartCanvas.value!, {
    type: 'bar',
    data: {
      labels: data.labels,
      datasets: [
        {
          label: 'Daromad',
          data: data.income,
          backgroundColor: '#52c41a',
        },
        {
          label: 'Xarajat',
          data: data.expense,
          backgroundColor: '#ff4d4f',
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 500 },
        },
      },
    },
  })
}

onMounted(renderChart)

// Tranzaksiya o‘zgarsa diagrammani yangilash
watch(
  () => _transactionList.value,
  () => renderChart(),
  { deep: true },
)
</script>

<template>
  <div class="bg-white p-6 rounded-xl shadow-md">
    <h2 class="text-lg font-semibold mb-4">📊 Oylik daromad va xarajatlar</h2>
    <canvas ref="chartCanvas" height="100"></canvas>
  </div>
</template>
