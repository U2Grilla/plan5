<script setup lang="ts">
    import { ref } from 'vue';
    import { Head } from '@inertiajs/vue3';
    import Preloader from '@/partials/Preloader.vue';
    import SideNav from '@/partials/nav/SideNav.vue';
    import SideToggleOverlay from '@/partials/nav/SideToggleOverlay.vue';
    import TopNav from '@/partials/nav/TopNav.vue';
 
    const stickyMenu = false;
    const scrollTop = false;

    const sidebarToggle = ref(true);
    const mobileMenuToggle = ref(false);
    const { title = "Dashboard" } = defineProps<{ title?: String }>();
</script>

<template>
    <Head :title />
    <div 
        id="app-container" 
        class="flex h-screen overflow-hidden"
    >
        <SideNav v-model="sidebarToggle" 
            :onMouseenter="onMouseenter" 
            :onMouseleave="onMouseleave"             
        />

        <div class="relative flex flex-col flex-1 overflow-x-hidden overflow-y-auto">
            <SideToggleOverlay v-model="sidebarToggle" />
            <TopNav 
                v-model:sideNavToggle="sidebarToggle"
                v-model:mobileMenuToggle="mobileMenuToggle"
            />
            <!-- ===== Main Content Start ===== -->
            <main>
                <div class="p-4 mx-auto max-w-(--breakpoint-3xl) md:p-6">
                    <div class="grid grid-cols-12 gap-4 md:gap-6">
                        <slot />
                    </div>
                </div>
            </main>
            <!-- ===== Main Content End ===== -->
        </div>        
    </div>
</template>