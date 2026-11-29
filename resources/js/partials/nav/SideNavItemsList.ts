import { index as dashboard } from '@/routes/dashboard';

interface SideNavMenuItem {
    title: string;
    route: string;
    component: string;
    icon?: string;
    children?: SideNavMenuItem[];
}

export const SideNavItemsListMain: SideNavMenuItem[] = [
    {
        title: 'Панель управления',
        icon: 'ObjectsColumn',
        route: dashboard.url(),
        component: 'admin/Dashboard',
        children: [],
    },
    {
        title: 'Кампании',
        icon: 'CodeBranch',
        route: '/test',
        component: 'admin/TestPage',
        children: [
            {
                title: 'Все кампании',
                route: '/test-child',
                component: 'admin/TestPageChild',
            },
            {
                title: 'Новая кампания',
                route: '/test-child',
                component: 'admin/TestPageChild',
            },
        ],
    },
    {
        title: 'Аналитика',
        icon: 'ChartLine',
        route: '/test',
        component: 'admin/TestPage1',
        children: [],
    },
    {
        title: 'Интеграции',
        icon: 'Microchip',
        route: '/test',
        component: 'admin/TestPage2',
        children: [],
    },
    {
        title: 'Календарь',
        icon: 'CalendarClock',
        route: '/test',
        component: 'admin/TestPage3',
        children: [],
    },
    {
        title: 'Настройки',
        icon: 'Cog',
        route: '/test',
        component: 'admin/TestPage4',
        children: [],
    },
]

export const SideNavItemsListSecondary: SideNavMenuItem[] = [
    {
        title: 'Панель управления',
        icon: 'ObjectsColumn',
        route: dashboard.url(),
        component: 'admin/Dashboard',
        children: [],
    },
    {
        title: 'Кампании',
        icon: 'CodeBranch',
        route: '/test',
        component: 'admin/TestPage',
        children: [],
    },
    {
        title: 'Аналитика',
        icon: 'ChartLine',
        route: '/test',
        component: 'admin/TestPage1',
        children: [],
    },
    {
        title: 'Интеграции',
        icon: 'Microchip',
        route: '/test',
        component: 'admin/TestPage2',
        children: [],
    },
    {
        title: 'Календарь',
        icon: 'CalendarClock',
        route: '/test',
        component: 'admin/TestPage3',
        children: [],
    },
    {
        title: 'Настройки',
        icon: 'Cog',
        route: '/test',
        component: 'admin/TestPage4',
        children: [],
    },
]