<script setup lang="ts">
import { computed } from 'vue';

// Definisikan tipe data untuk props agar lebih aman
interface Column {
  key: string;
  label: string;
}

// Komponen menerima props untuk kolom, data, dan paginasi
const props = defineProps<{
  columns: Column[];
  data: any[];
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
}>();

// Emit event saat halaman paginasi diubah
const emit = defineEmits(['update:currentPage']);

// Hitung total halaman untuk paginasi
const totalPages = computed(() => {
  if (props.totalItems === 0 || props.itemsPerPage === 0) return 1;
  return Math.ceil(props.totalItems / props.itemsPerPage);
});

// Fungsi untuk berpindah halaman
function changePage(page: number) {
  if (page < 1 || page > totalPages.value) return;
  emit('update:currentPage', page);
}
</script>

<template>
  <div>
    <div class="overflow-x-auto border border-gray-200 rounded-lg">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
        <tr>
          <th
              v-for="col in columns"
              :key="col.key"
              scope="col"
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            {{ col.label }}
          </th>
        </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
        <tr v-if="data.length === 0">
          <td :colspan="columns.length" class="px-6 py-10 text-center text-gray-500">
            Tidak ada data untuk ditampilkan.
          </td>
        </tr>
        <tr v-else v-for="(item, itemIndex) in data" :key="item.id || itemIndex" class="hover:bg-gray-50">
          <td v-for="col in columns" :key="col.key" class="px-6 py-4 whitespace-nowrap text-sm">
            <slot :name="`cell(${col.key})`" :item="item" :value="item[col.key]" :index="itemIndex">
              <span class="text-gray-900">{{ item[col.key] }}</span>
            </slot>
          </td>
        </tr>
        </tbody>
      </table>
    </div>

    <div v-if="totalPages > 1 && data.length > 0" class="px-6 py-4 border-t flex items-center justify-between">
      <div class="text-sm text-gray-500">
        Menampilkan
        <span class="font-medium">{{ (currentPage - 1) * itemsPerPage + 1 }}</span>
        sampai
        <span class="font-medium">{{ Math.min(currentPage * itemsPerPage, totalItems) }}</span>
        dari
        <span class="font-medium">{{ totalItems }}</span> pendaftar
      </div>
      <div class="flex space-x-2">
        <button
            @click="changePage(currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-3 py-1 border rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Sebelumnya
        </button>
        <button
            v-for="page in totalPages"
            :key="page"
            @click="changePage(page)"
            :class="[
            'px-3 py-1 border rounded-md text-sm font-medium',
            page === currentPage ? 'bg-indigo-600 text-white' : 'text-gray-700 bg-white hover:bg-gray-50'
          ]"
        >
          {{ page }}
        </button>
        <button
            @click="changePage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="px-3 py-1 border rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Selanjutnya
        </button>
      </div>
    </div>
  </div>
</template>