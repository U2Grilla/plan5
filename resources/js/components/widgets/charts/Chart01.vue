<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { onClickOutside } from '@vueuse/core';
import EllipsisV from '@primeicons/vue/ellipsis-v';

// Dropdown area toggles
const isDropdownOpened = ref(false);
const dropdownAreaTarget = useTemplateRef('dropdownAreaTarget');
onClickOutside(dropdownAreaTarget, (event) => {
    if (isDropdownOpened.value !== true) {
        return;
    }
    isDropdownOpened.value = false;
});
</script>

<template>
    <div
        class="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 sm:px-6 sm:pt-6 dark:border-gray-800 dark:bg-white/[0.03]"
    >
        <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">
                Monthly Sales
            </h3>

            <div
                class="relative h-fit"
                ref="dropdownAreaTarget"
                x-data="{isDropdownOpened: false}"
            >
                <button
                    @click="isDropdownOpened = !isDropdownOpened"
                    :class="
                        isDropdownOpened
                            ? 'text-gray-700 dark:text-white'
                            : 'text-gray-400 hover:text-gray-700 dark:hover:text-white'
                    "
                >
                    <EllipsisV size="20" />
                </button>
                <div
                    v-show="isDropdownOpened"
                    @click.outside="isDropdownOpened = false"
                    class="absolute top-full right-0 z-40 w-40 space-y-1 rounded-2xl border border-gray-200 bg-white p-2 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
                >
                    <button
                        class="flex w-full rounded-lg px-3 py-2 text-left text-theme-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                    >
                        View More
                    </button>
                    <button
                        class="flex w-full rounded-lg px-3 py-2 text-left text-theme-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>

        <div class="custom-scrollbar max-w-full overflow-x-auto">
            <div class="-ml-5 min-w-[650px] pl-2 xl:min-w-full">
                <apexchart
                    type="bar"                    
                    height="200",
                    class="-ml-5 h-full min-w-[650px] pl-2 xl:min-w-full"    
                    :options="{  
                         chart: {
                            fontFamily: 'Geologica, sans-serif',
                            type: 'bar',
                            toolbar: {
                                show: false,
                            },
                        },                   
                        colors: ['#465fff'],
                        plotOptions: {
                            bar: {
                                horizontal: false,
                                columnWidth: '39%',
                                borderRadius: 5,
                                borderRadiusApplication: 'end',
                            },
                        },
                        dataLabels: {
                            enabled: false,
                        },
                        stroke: {
                            show: true,
                            width: 4,
                            colors: ['transparent'],
                        },
                        xaxis: {
                            categories: [
                                'Jan',
                                'Feb',
                                'Mar',
                                'Apr',
                                'May',
                                'Jun',
                                'Jul',
                                'Aug',
                                'Sep',
                                'Oct',
                                'Nov',
                                'Dec',
                            ],
                            axisBorder: {
                                show: false,
                            },
                            axisTicks: {
                                show: false,
                            },
                        },
                        yaxis: {
                            title: false,
                        },
                        legend: {
                            show: true,
                            position: 'top',
                            horizontalAlign: 'left',
                            fontFamily: 'Outfit',

                            markers: {
                                radius: 99,
                            },
                        },
                        grid: {
                            yaxis: {
                                lines: {
                                    show: true,
                                },
                            },
                        },
                        fill: {
                            type: 'gradient',
                            gradient: {
                                type: 'vertical',
                                gradientToColors: ['#7592FF'],
                                inverseColors: true,
                                shadeIntensity: 1,
                                opacityFrom: 1,
                                opacityTo: 1,
                                stops: [0, 100],
                            },
                        },
                        tooltip: {
                            x: {
                                show: false,
                            },
                            y: {
                                formatter: function (val: any) {
                                    return val;
                                },
                            },
                        },
                    }"
                    :series="[
                        {
                            name: 'Sales',
                            data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112],
                        }
                    ]"
                ></apexchart>
                <!-- <div
                    id="chartOne"
                    class="-ml-5 h-full min-w-[650px] pl-2 xl:min-w-full"
                ></div> -->
            </div>
        </div>
    </div>
</template>
