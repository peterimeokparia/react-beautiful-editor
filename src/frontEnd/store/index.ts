import { configureStore, combineReducers, compose } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from 'react-redux';
import { editorBlockReducer } from './features/editorReducerSlice';
import { editorTextFormattingReducer } from './features/editorTextFormattingReducerSlice';
import logger from 'redux-logger';

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
  }
}

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const rootReducer = combineReducers({
    editorBlock: editorBlockReducer,
    editorTextFormat: editorTextFormattingReducer
});

export const store = configureStore({
  reducer: {
    editorBlock: editorBlockReducer,
    editorTextFormat: editorTextFormattingReducer,
    // Add more reducers as needed
  },
});

export function setupStore(preloadedState?: Partial<RootState>) {
 return configureStore({
    reducer: {
        editorBlock: editorBlockReducer,
        editorTextFormat: editorTextFormattingReducer,
        // Add more reducers as needed
    },
    middleware: (getDefaultEnhancers) => getDefaultEnhancers().concat([logger]),
    devTools: true 
  })
};


// export function setupStore(preloadedState?: Partial<RootState>) {
//    return configureStore({
//     reducer: rootReducer,
//     preloadedState,
//     middleware: (getDefaultEnhancers) => getDefaultEnhancers().concat([logger]),
//     enhancers: (getDefaultEnhancers) =>
//     getDefaultEnhancers({
//         autoBatch: false,
//     }).concat(composeEnhancers),
//    })
// };

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector =  useSelector<RootState>

