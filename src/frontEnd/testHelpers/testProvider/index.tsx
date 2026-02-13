// https://www.robinwieruch.de/react-testing-library/
import '@testing-library/jest-dom';
import type {  JSX, ReactElement, ReactNode } from 'react';
import type { AppStore, RootState } from '../../store';
import type { RenderOptions } from '@testing-library/react';
import { fireEvent, screen } from '@testing-library/react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { setupStore  } from '../../store';
import userEvent from '@testing-library/user-event';
import * as React from 'react';


// This type interface extends the default options for render from RTL, as well
// as allows the user to specify other things such as initialState, store.
interface ExtendedRenderOptions extends Omit<RenderOptions, 'queries'> {
    preloadedState?: Partial<RootState>,
    store?: AppStore
};

interface IFormHandler {
    dataSet: { id: number, label: RegExp, value: string, selector: string }[];
    handleChange: (e: Event, id: number) => void;
}

export function renderWithProviders(
    ui: ReactElement,
    {
        preloadedState = {},
        store = setupStore(preloadedState)
    }: ExtendedRenderOptions = {}
) {
    function Wrapper({children}: {children: ReactNode}): JSX.Element {
        return <Provider store={store}>{children}</Provider>;
    }
    return { store, ...render(ui, {wrapper: Wrapper, ...render})}
}

export async function handleForms( { dataSet, handleChange }: IFormHandler ) {
    for( let i = 0; i < dataSet?.length; ++i ) {
        // const inputNode = screen.getByLabelText(dataSet[i]?.label, { selector: dataSet[i]?.selector });
        const inputNode = screen.getByPlaceholderText(dataSet[i]?.label);
        if ( inputNode ) {
            inputNode.onchange = (e) => handleChange(e, i);
            await userEvent.type(inputNode, dataSet[i]?.value);
            fireEvent.change(inputNode, {onchange: handleChange});
        }
    }
}