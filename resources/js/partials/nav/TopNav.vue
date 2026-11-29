<script setup lang="ts">
    import { ref, useTemplateRef, onMounted } from 'vue';
    import { onClickOutside } from '@vueuse/core';

    // Icons
    import BlockQuote from '@primeicons/vue/block-quote';
    import Bars from '@primeicons/vue/bars';
    import Search from '@primeicons/vue/search';
    import ChevronRight from '@primeicons/vue/chevron-right';
    import ChevronDown from '@primeicons/vue/chevron-down';
    import Sun from '@primeicons/vue/sun';
    import Moon from '@primeicons/vue/moon';
    import Bell from '@primeicons/vue/bell';
    import Times from '@primeicons/vue/times';
    import User from '@primeicons/vue/user';
    import Cog from '@primeicons/vue/cog';
    import InfoCircle from '@primeicons/vue/info-circle';
    import SignOut from '@primeicons/vue/sign-out';

    // Dark Mode toggle
    const isDarkMode = ref(false);

    // Menus
    const sideNavToggle = defineModel('sideNavToggle');
    const mobileMenuToggle = defineModel('mobileMenuToggle');

    // Notifications
    const isNotificationBarExpanded = ref(false);
    const hasUnreadNotices = ref(false);
    const notificationAreaTarget = useTemplateRef('notification-area');
    onClickOutside(notificationAreaTarget, event => { 
        if (isNotificationBarExpanded.value !== true) {
            return;
        }
        isNotificationBarExpanded.value = false;
    });

    // User settings
    const isUserDropdownExpanded = ref(false);
    const userDropdownAreaTarget = useTemplateRef('user-dropdown-area');
    onClickOutside(userDropdownAreaTarget, event => { 
        if (isUserDropdownExpanded.value !== true) {
            return;
        }
        isUserDropdownExpanded.value = false;
    });

    onMounted(() => {
        isDarkMode.value = document.documentElement.classList.contains('dark');
    });

    function toggleDarkMode() {
        isDarkMode.value = !isDarkMode.value;
        if ( isDarkMode.value ) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }

    function toggleSideNav() {
        sideNavToggle.value = !sideNavToggle.value;
    }

    function toggleMobileMenu() {
        mobileMenuToggle.value = !mobileMenuToggle.value;
    }
</script>

<template>
    <header class="sticky top-0 z-99999 flex w-full border-gray-200 bg-white lg:border-b duration-0 dark:border-gray-800 dark:bg-gray-900">
        <div class="flex grow flex-col items-center justify-between lg:flex-row lg:px-6">
            <div class="flex w-full items-center justify-between gap-2 border-b border-gray-200 px-3 py-3 sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4 dark:border-gray-800">
                
                <button
                    :class="{ 
                        'lg:bg-transparent dark:lg:bg-transparent bg-gray-100 dark:bg-gray-800': !sidebarToggle
                    }"
                    class="z-99999 flex h-10 w-10 items-center justify-center rounded-lg border-gray-200 text-gray-500 lg:h-11 lg:w-11 lg:border dark:border-gray-800 dark:text-gray-400"
                    @click.stop="toggleSideNav"
                >
                    <BlockQuote size="23" />
                </button>

                <a href="index.html" class="lg:hidden">
                    <img class="dark:hidden" src="/assets/images/logo.svg" alt="Logo" />
                    <img class="hidden dark:block" src="/assets/images/logo-dark.svg" alt="Logo" />
                </a>

                <button 
                    class="z-99999 flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 lg:hidden dark:text-gray-400 dark:hover:bg-gray-800"
                    :class="mobileMenuToggle ? 'bg-gray-100 dark:bg-gray-800' : ''"
                    @click.stop="toggleMobileMenu"
                >
                    <Bars size="23" />
                </button>

                <div class="hidden lg:block">
                    <form>
                        <div class="relative">
                            <span class="absolute top-1/2 left-4 -translate-y-1/2">
                                <span class="text-gray-500 dark:text-gray-400">
                                    <Search size="23" />
                                </span>
                            </span>
                            <input
                                type="text"
                                placeholder="Search or type command..."
                                id="search-input"
                                class="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-200 bg-transparent py-2.5 pr-14 pl-12 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden xl:w-[430px] dark:border-gray-800 dark:bg-gray-900 dark:bg-white/[0.03] dark:text-white/90 dark:placeholder:text-white/30"
                            />

                            <button
                                id="search-button"
                                class="absolute top-0 right-0 bottom-0 inline-flex items-center gap-0.5 rounded-lg px-[7px] py-[4.5px] text-xs -tracking-[0.2px] text-gray-500 dark:text-gray-400"
                            >                                
                                <span class="text-gray-500 dark:text-gray-400">
                                    <ChevronRight size="23" />
                                </span>
                            </button>
                        </div>
                    </form>
                </div>

                <div
                    :class="mobileMenuToggle ? 'flex' : 'hidden'"
                    class="shadow-theme-md w-full items-center justify-between gap-4 px-5 py-4 lg:flex lg:justify-end lg:px-0 lg:shadow-none"
                >
                    <div class="2xsm:gap-3 flex items-center gap-2">
                        <!-- Dark Mode Toggler -->
                        <button
                            class="hover:text-dark-900 relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                            @click.prevent="darkMode = !darkMode"
                        >
                            <Sun 
                                v-if="isDarkMode" 
                                size="23" 
                                @click.stop="toggleDarkMode"
                            />                            
                            <Moon 
                                v-else-if="!isDarkMode" 
                                size="23" 
                                @click.stop="toggleDarkMode"
                            />
                        </button>
                        <!-- Dark Mode Toggler -->

                        <!-- Notification Menu Area -->
                        <div
                            ref="notification-area"
                            class="relative"
                        >
                            <button
                                class="hover:text-dark-900 relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                                @click.stop="isNotificationBarExpanded = !isNotificationBarExpanded; hasUnreadNotices = false"
                            >
                                <span
                                    class="absolute top-0.5 right-0 z-1 h-2 w-2 rounded-full bg-orange-400"
                                    :class="hasUnreadNotices ? 'flex' : 'hidden'"
                                >
                                    <span
                                        class="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"
                                    ></span>
                                </span>

                                <Bell size="23" />
                            </button>

                            <!-- Dropdown Start -->
                            <div
                                v-show="isNotificationBarExpanded"
                                class="shadow-theme-lg dark:bg-gray-dark absolute -right-[240px] mt-[17px] flex h-[480px] w-[350px] flex-col rounded-2xl border border-gray-200 bg-white p-3 sm:w-[361px] lg:right-0 dark:border-gray-800"
                            >
                                <div class="mb-3 flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-800">
                                    <h5 class="text-lg font-semibold text-gray-800 dark:text-white/90">
                                        Notifications
                                    </h5>
                                    <button
                                        @click="isNotificationBarExpanded = false"
                                        class="text-gray-500 dark:text-gray-400"
                                    >
                                        <Times size="23" />
                                    </button>
                            </div>

                            <ul class="custom-scrollbar flex h-auto flex-col overflow-y-auto">
                                <li>
                                    <a
                                        class="flex gap-3 rounded-lg border-b border-gray-100 p-3 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5"
                                        href="#"
                                    >
                                        <span class="relative z-1 block h-10 w-full max-w-10 rounded-full">
                                            <img
                                                src="/assets/images/logo.svg"
                                                alt="User"
                                                class="overflow-hidden rounded-full"
                                            />
                                            <span class="bg-success-500 absolute right-0 bottom-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900"
                                            ></span>
                                        </span>

                                        <span class="block">
                                            <span class="text-theme-sm mb-1.5 block text-gray-500 dark:text-gray-400">
                                            <span class="font-medium text-gray-800 dark:text-white/90">
                                                Terry Franci
                                            </span>
                                                requests permission to change
                                            <span class="font-medium text-gray-800 dark:text-white/90">
                                                Project - Nganter App
                                            </span>
                                        </span>

                                        <span class="text-theme-xs flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                            <span>Project</span>
                                            <span class="h-1 w-1 rounded-full bg-gray-400"></span>
                                            <span>5 min ago</span>
                                            </span>
                                        </span>
                                    </a>
                                </li>
                            </ul>

                            <a
                                href="#"
                                class="text-theme-sm shadow-theme-xs mt-3 flex justify-center rounded-lg border border-gray-300 bg-white p-3 font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                            >
                                View All Notification
                            </a>
                        </div>
                        <!-- Dropdown End -->
                    </div>
                    <!-- Notification Menu Area -->
                </div>

                <!-- User Area -->
                <div
                    class="relative"
                >
                        <a
                            ref="user-dropdown-area"
                            class="flex items-center text-gray-700 dark:text-gray-400"
                            href="#"
                            @click.stop="isUserDropdownExpanded = !isUserDropdownExpanded"
                        >
                            <span class="mr-3 h-11 w-11 overflow-hidden rounded-full">
                                <img src="/assets/images/logo.svg" alt="User" />
                            </span>
                            <span class="text-theme-sm mr-1 block font-medium"> Musharof </span>
                            <ChevronDown size="20" />
                        </a>

                        <!-- Dropdown Start -->
                        <div
                            v-if="isUserDropdownExpanded"
                            class="shadow-theme-lg dark:bg-gray-dark absolute right-0 mt-[17px] flex w-[260px] flex-col rounded-2xl border border-gray-200 bg-white p-3 dark:border-gray-800"
                        >
                            <div>
                                <span class="text-theme-sm block font-medium text-gray-700 dark:text-gray-400">
                                    Musharof Chowdhury
                                </span>
                                <span class="text-theme-xs mt-0.5 block text-gray-500 dark:text-gray-400">
                                    randomuser@pimjo.com
                                </span>
                            </div>

                            <ul class="flex flex-col gap-1 border-b border-gray-200 pt-4 pb-3 dark:border-gray-800">
                                <li>
                                    <a
                                        href="profile.html"
                                        class="group text-theme-sm flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                                    >
                                        <User size="23" />
                                        Edit profile
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="messages.html"
                                        class="group text-theme-sm flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                                    >                                    
                                        <Cog size="23" />
                                        Account settings
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="settings.html"
                                        class="group text-theme-sm flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                                    >
                                        <InfoCircle size="23" />
                                        Support
                                    </a>
                                </li>
                            </ul>
                            <button class="group text-theme-sm mt-3 flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                <SignOut size="23" />
                                Sign out
                            </button>
                        </div>
                        <!-- Dropdown End -->
                    </div>
                    <!-- User Area -->
                </div>
            </div>
        </div>
    </header>
</template>