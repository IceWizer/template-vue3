import type { RouteNamedMap } from 'vue-router/auto/routes';
import { HomeIcon, type TablerIconComponent } from 'vue-tabler-icons';

const menu: { name: string, icon: TablerIconComponent, routeName: keyof RouteNamedMap }[] = [];

menu.push({
    name: 'dashboard',
    icon: HomeIcon,
    routeName: 'dashboard'
})

export { menu };
