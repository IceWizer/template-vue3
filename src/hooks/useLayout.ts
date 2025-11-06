import { DEFAULT_LAYOUT, Layout, LAYOUTS } from "@/models/core/layout";
import { ref, watch, type Ref } from "vue";
import { useRoute } from "vue-router/auto";

const useLayout: () => Ref<Layout | null> = () => {
  const layout = ref<Layout | null>(null);
  const route = useRoute();

  watch(route, (newRoute) => {
    layout.value = LAYOUTS[newRoute?.meta.layout as keyof typeof LAYOUTS] || DEFAULT_LAYOUT;
  }, { immediate: true, deep: true });

  return layout;
}

export default useLayout;