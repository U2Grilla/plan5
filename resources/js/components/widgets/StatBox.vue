<script setup lang="ts">
import ArrowUp from '@primeicons/vue/arrow-up';
import ArrowDown from '@primeicons/vue/arrow-down';
import Cog from '@primeicons/vue/cog';
import Microchip from '@primeicons/vue/microchip';
import Dollar from '@primeicons/vue/dollar';

const props = defineProps<{
    title: string;
    stat: string;
    statRate: number;
    icon: keyof typeof iconMap;
}>();

const iconMap = {
    Cog,
    Microchip,
    Dollar,
};
</script>

<template>
    <!-- Metric Item Start -->
    <div
        class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/[0.03]"
    >
        <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800"
        >
            <span class="icon-holder">
                <component :is="iconMap[icon]" size="23" />
            </span>
        </div>

        <div class="mt-3 flex items-end justify-between">
            <div>
                <span class="text-sm text-gray-500 dark:text-gray-400">
                    {{ title }}
                </span>
                <h4
                    class="mt-2 text-title-sm font-bold text-gray-800 dark:text-white/90"
                >
                    {{ stat }}
                </h4>
            </div>

            <div class="flex items-center gap-1">
                <span
                    class="flex items-center rounded-full py-1 pr-2.5 pl-2 text-sm font-medium"
                    :class="
                        statRate >= 0
                            ? 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500'
                            : 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
                    "
                >
                    <ArrowUp v-if="statRate >= 0" size="13" />
                    <ArrowDown v-else-if="statRate < 0" size="13" />
                    <span
                        class="flex items-center rounded-full pl-1 text-theme-xs font-medium"
                    >
                        {{ Math.abs(statRate) }}%
                    </span>
                </span>

                <span class="text-theme-xs text-gray-500 dark:text-gray-400">
                    to last month
                </span>
            </div>
        </div>
    </div>
    <!-- Metric Item End -->
</template>
