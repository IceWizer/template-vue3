import { ref, useTemplateRef } from "vue";

type Props<T extends object> = {
    name: string;
    defaultValue: T;
};

const useForm = <T extends object>({ name, defaultValue }: Props<T>) => {

    return {
        form: useTemplateRef<HTMLFormElement>(name),
        model: ref<T>(defaultValue),
    };
};

export default useForm;