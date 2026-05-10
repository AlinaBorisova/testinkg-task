import { combineReducers, configureStore } from '@reduxjs/toolkit'
import taskListReducer from './taskSlice';
import { loadState, saveState } from 'src/utils/persist';

const rootReducer = combineReducers({
  taskList: taskListReducer,
});

export const setupStore = (preloadedState?: Partial<RootState>) => {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
  });

  store.subscribe(() => {
    saveState({
      ...store.getState()
    });
  });

  return store;
};

export const store = setupStore(loadState());

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
