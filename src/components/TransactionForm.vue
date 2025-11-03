<template>
  <a-card title="Yangi tranzaksiya qo‘shish" class="mb-4">
    <a-form layout="vertical" :model="form" @finish="onSubmit" @finishFailed="onError">
      <!-- Sana -->
      <a-form-item label="Sana" name="date" :rules="[{ required: true, message: 'Sana kiriting' }]">
        <a-date-picker v-model:value="form.date" style="width: 100%" />
      </a-form-item>

      <!-- Tur (Daromad/Xarajat) -->
      <a-form-item label="Turi" name="type" :rules="[{ required: true, message: 'Turi tanlang' }]">
        <a-select v-model:value="form.type" placeholder="Tanlang">
          <a-select-option value="income">Daromad</a-select-option>
          <a-select-option value="expense">Xarajat</a-select-option>
        </a-select>
      </a-form-item>

      <!-- Kategoriya -->
      <a-form-item
        label="Kategoriya"
        name="category"
        :rules="[{ required: true, message: 'Kategoriya kiriting' }]"
      >
        <a-input v-model:value="form.category" placeholder="Masalan: Maosh, Oziq-ovqat..." />
      </a-form-item>

      <!-- Summa -->
      <a-form-item
        label="Summa"
        name="amount"
        :rules="[
          { required: true, message: 'Summani kiriting' },
          {
            type: 'number',
            min: 0.01,
            message: 'Musbat qiymat kiriting',
            transform: (v) => Number(v),
          },
        ]"
      >
        <a-input-number v-model:value="form.amount" :min="0" style="width: 100%" />
      </a-form-item>

      <!-- Izoh -->
      <a-form-item label="Izoh" name="comment">
        <a-input v-model:value="form.comment" placeholder="Ixtiyoriy izoh" />
      </a-form-item>

      <a-form-item>
        <a-button type="primary" html-type="submit">Saqlash</a-button>
        <a-button style="margin-left: 10px" @click="resetForm">Tozalash</a-button>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useTransactionStore } from '@/stores/transactionStore'
import { notification } from 'ant-design-vue'

// Store
const store = useTransactionStore()

// Forma modeli
const form = reactive({
  date: '',
  type: '',
  category: '',
  amount: 0,
  comment: '',
})

// Saqlash funksiyasi
function onSubmit() {
  const newTransaction = {
    id: Date.now(),
    ...form,
  }
  store.add(newTransaction)
  notification.success({
    message: 'Tranzaksiya qo‘shildi',
    description: `${form.category} (${form.type === 'income' ? 'Daromad' : 'Xarajat'})`,
  })
  resetForm()
}

// Xatoliklar
function onError() {
  notification.error({
    message: 'Forma to‘liq emas',
    description: 'Iltimos, barcha majburiy maydonlarni to‘ldiring',
  })
}

// Formani tozalash
function resetForm() {
  form.date = ''
  form.type = ''
  form.category = ''
  form.amount = 0
  form.comment = ''
}
</script>

<style scoped>
.mb-4 {
  margin-bottom: 16px;
}
</style>
