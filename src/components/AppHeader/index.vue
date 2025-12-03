<template>
  <div
    class="h-[68] p-2 flex items-center justify-between"
    :style="{ backgroundColor: theme.current.hex }">
    <div>1</div>
    <div class="">
      <div class="flex flex-col gap-8">
        <ColorPicker />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'
import { ArrowUpIcon } from 'lucide-vue-next'
import { Button } from '~/components/ui/button'
import ColorPicker from '@/components/ColorPicker/index.vue'

const theme = useThemeStore()
</script>
