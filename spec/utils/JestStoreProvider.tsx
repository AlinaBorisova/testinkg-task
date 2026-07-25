import { Provider } from "react-redux";
import { useMemo } from "react";
import { setupStore, store } from "src/store/configureStore";

type Props = {
    children: React.ReactNode
}

export const JestStoreProvider = ({ children }: Props) => {
    const store = useMemo(() => setupStore(), []);
    return (
        <Provider store={store}>{children}</Provider>
    )
};
