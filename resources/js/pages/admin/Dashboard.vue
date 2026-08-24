<script setup lang="ts">
    import AppLayout from '@/layouts/admin/AppLayout.vue';
    import StatBox from '@/components/widgets/StatBox.vue'
    import AreaChart from '@/components/widgets/charts/AreaChart.vue'
</script>

<script lang="ts">
    export default { layout: AppLayout };
</script>

<template>
    <div class="col-span-12 space-y-6">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 md:gap-6">
            <StatBox 
                title="Avg Client Rating"
                stat="7.4/10"
                statRate="-5.12"
                icon="Microchip" 
            />
            <StatBox 
                title="Instagram Followers"
                stat="4761"
                statRate="11.67"
                icon="Cog" 
            />
            <StatBox 
                title="Total Revenue"
                stat="$9,758"
                statRate="11.67"
                icon="Cog" 
            />
        </div>
    </div>

    <div class="col-span-12 space-y-6 xl:col-span-8">
        <AreaChart />
    </div>

    <div class="col-span-12 space-y-6 xl:col-span-4">
        <!-- ====== Chart Three Start -->
        <!-- ====== Chart Three End -->
    </div>
</template>
