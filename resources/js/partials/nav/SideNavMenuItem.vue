<script setup lang="ts">
    import { computed, ref, watch } from 'vue';
    import { usePage, Link } from '@inertiajs/vue3';

    import Home from '@primeicons/vue/home';
    import ObjectsColumn from '@primeicons/vue/objects-column';
    import CodeBranch from '@primeicons/vue/code-branch';
    import Cog from '@primeicons/vue/cog';
    import Microchip from '@primeicons/vue/microchip';
    import ChartLine from '@primeicons/vue/chart-line';
    import CalendarClock from '@primeicons/vue/calendar-clock';
    import ChevronDown from '@primeicons/vue/chevron-down';
    import ChevronUp from '@primeicons/vue/chevron-up';

    const component = computed(() => usePage().component);
    
    interface Props {
        route: string,
        title: string,
        icon: string,
        children: array,
        isCurrentPage: boolean,
        sidebarToggle: boolean,
    };

    const props = withDefaults(defineProps<Props>(), {
        children: []
    });
    
    const iconMap = {
        Home,
        ObjectsColumn,
        CodeBranch,
        Cog,
        Microchip,
        ChartLine,
        CalendarClock,
    };
    
    const isDropdownActive = ref(props.isCurrentPage);
    watch(() => props.isCurrentPage, (val) => {
        isDropdownActive.value = val;
    });

</script>

<template>
    <li>
        <Link 
            :href="route"
            class="menu-item group"
            :class="isCurrentPage ? 'menu-item-active' : 'menu-item-inactive'"
        >
            <component 
                :is="iconMap[icon]" 
                size="23" 
                class="transition-[margin] duration-[0] delay-[150]"
                :class="sidebarToggle ? 'mr-[10px]' : 'mr-[0px]'"
            />            
            <span 
                class="menu-item-text" 
                :class="sidebarToggle ? 'sidenav-content-visible' : 'sidenav-content-hidden'"
            >
                {{ title }}
            </span>            
            <ChevronDown v-if="!isDropdownActive && children.length != 0"
                size="23" 
                class="menu-item-arrow" 
                :class="sidebarToggle ? 'sidenav-content-visible' : 'sidenav-content-hidden'"
                @click.prevent="isDropdownActive = true"
            /> 
            <ChevronUp v-else-if="isDropdownActive && children.length != 0" 
                size="23" 
                class="menu-item-arrow" 
                :class="sidebarToggle ? 'sidenav-content-visible' : 'sidenav-content-hidden'"
                @click.prevent="isDropdownActive = false"
            />    
        </Link>

        <template v-if="children.length != 0">
            <div 
                class="overflow-hidden transform translate"
                :class="isDropdownActive ? 'block' : 'hidden'"                
            >
                <ul class="flex flex-col gap-1 mt-2 menu-dropdown pl-9 ">
                    <li v-for="child in children">
                        <Link :href="child.route"
                            class="menu-dropdown-item group"
                            :class="component === child.component ? 'menu-dropdown-item-active' : 'menu-dropdown-item-inactive'"
                        >{{ child.title }}</Link>
                    </li>
                </ul>
            </div>
        </template>
    </li>
</template>