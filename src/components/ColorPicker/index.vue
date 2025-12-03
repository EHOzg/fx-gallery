<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button variant="outline" class="w-48 justify-start font-medium">
        <div
          class="w-5 h-5 rounded mr-3 border shadow-sm"
          :style="{ backgroundColor: theme.current.hex }" />
        {{ theme.current.name }}
        <span class="ml-2 text-muted-foreground">{{ theme.current.hex }}</span>
      </Button>
    </PopoverTrigger>

    <PopoverContent
      ref="contentRef"
      class="w-96 p-0"
      side="bottom"
      align="start">
      <Command>
        <CommandInput placeholder="搜索中国传统色…" />
        <CommandList>
          <CommandEmpty>未找到颜色</CommandEmpty>

          <CommandGroup>
            <CommandItem
              v-for="color in colors"
              :key="color.name"
              :value="color.name"
              class="cursor-pointer"
              @select="() => theme.setPrimary(color)">
              <div class="flex items-center gap-4 w-full">
                <div
                  class="w-10 h-10 rounded border shadow-sm shrink-0"
                  :style="{ backgroundColor: color.hex }" />
                <div class="flex-1 min-w-0">
                  <div class="font-medium text-sm truncate">
                    {{ color.name }}
                  </div>
                  <div class="text-xs text-muted-foreground truncate">
                    {{ color.hex }}
                  </div>
                </div>
                <div
                  v-if="theme.current.name === color.name"
                  class="w-5 h-5 rounded-full bg-primary ring-2 ring-offset-2 ring-primary" />
              </div>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import colorsData from '@/assets//color/chinese-traditional-colors.json'
import { useThemeStore } from '@/stores/theme'
import { Button } from '~/components/ui/button'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '~/components/ui/popover'
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from '~/components/ui/command'
import type { ColorItem } from '@/types/color'

const theme = useThemeStore()

const colors: ColorItem[] = colorsData.colors

const contentRef = ref()
</script>
