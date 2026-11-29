<script setup lang="ts">
    import { ref, computed, watch } from 'vue';
    import { usePage } from '@inertiajs/vue3';
    import { SideNavItemsListMain, SideNavItemsListSecondary } from './SideNavItemsList';
    import SideNavMenuItem from './SideNavMenuItem.vue';

    const sidebarToggle = defineModel();
    const props = defineProps<{
        sidebarToggle: boolean,
        onMouseenter,
        onMouseleave
    }>();

    const requestComponent = computed(() => usePage().component);
</script>

<template>
    <aside 
        class="sidebar fixed left-0 top-0 z-9999 flex h-screen w-[290px] flex-col overflow-hidden border-r border-gray-200 bg-white transition-[background,width] duration-[0ms,150ms] ease-in-out dark:border-gray-800 dark:bg-black lg:static lg:translate-x-0"
        :class="sidebarToggle ? '-translate-x-full delay-0' : 'translate-x-0 lg:w-[90px] delay-100'"
    >
        <div class="px-4">            
            <div 
                class="flex items-center gap-2 pt-8 sidebar-header pb-7 justify-between h-[110px]"
                :class="sidebarToggle ? 'justify-between' : 'justify-center'"
            >
                <a href="index.html">
                    <span 
                        class="logo"
                        :class="sidebarToggle ? '' : 'hidden'"
                    >
                        <img class="dark:hidden" src="/assets/images/logo.svg" alt="Logo" />
                        <img class="hidden dark:block" src="/assets/images/logo-dark.svg" alt="Logo" />
                    </span>

                    <img 
                        class="logo-icon"
                        :class="sidebarToggle ? 'hidden' : ''"
                        src="/assets/images/logo-icon.svg"
                        alt="Logo"
                    />
                </a>
            </div>

            <div 
                class="flex flex-col overflow-y-auto no-scrollbar"
            >
                <nav>
                    <div>
                        <ul class="flex flex-col gap-1 mb-6">                 
                            <SideNavMenuItem v-for="MenuItem in SideNavItemsListMain" 
                                :title="MenuItem.title"
                                :route="MenuItem.route" 
                                :icon="MenuItem.icon"     
                                :children="MenuItem.children"                                             
                                :isCurrentPage="requestComponent === MenuItem.component ? true : false"
                                :sidebarToggle />                      
                        </ul>
                    </div>
                    
                    <div>
                        <h3 
                            class="mb-4 text-xs uppercase leading-[20px] text-gray-400 overflow-hidden"
                            :class="sidebarToggle ? 'sidenav-content-visible' : 'sidenav-content-hidden'"
                        >
                            <span class="menu-group-title">
                                Дополнительно
                            </span>
                        </h3>
                        <ul class="flex flex-col gap-1 mb-6">                 
                            <SideNavMenuItem v-for="MenuItem in SideNavItemsListSecondary"                            
                                :title="MenuItem.title"
                                :route="MenuItem.route" 
                                :icon="MenuItem.icon"   
                                :children="MenuItem.children"                      
                                :isCurrentPage="requestComponent === MenuItem.component" 
                                :sidebarToggle />                      
                        </ul>
                    </div>
                </nav>
            </div>            
        </div>
    </aside>
</template>
