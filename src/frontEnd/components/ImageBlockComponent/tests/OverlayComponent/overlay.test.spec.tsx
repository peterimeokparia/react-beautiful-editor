import userEvent from "@testing-library/user-event";
import type { SetStateAction } from "react";
import type { handleForms } from "../../../../testHelpers/testProvider";
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import type { EditorPositionTypeEnum } from "../../../../../enums";
import { renderWithProviders } from "../../../../testHelpers/testProvider";
import { OverlayComponent } from "../../components/OverlayComponent";

export type ImagePositionComponentProps = {
  display: boolean,
  changeOverlayTextPosition: boolean;
  editOverlayText: boolean;
  showOverlayTextColorPicker: boolean;
  showOverlayTextBackgroundColorPicker: boolean;
  handleShowOverlayTextColorPicker: ( contextMenuItem: boolean ) => void;
  handleShowOverlayTextBackgroundColorPicker: ( contextMenuItem: boolean ) => void;
  handleEnableEditOverlayText: ( contextMenuItem: boolean ) => void;
  handleDisplay: (displayValue: boolean) => void;
  handlePositionAlignment: ( position: EditorPositionTypeEnum ) => void;
};

test.skip('OverlayComponent: show overlaytext color picker', async () =>  {  

    const customProps = {
        display: false,
        changeOverlayTextPosition: false,
        editOverlayText: false,
        showOverlayTextColorPicker: true,
        showOverlayTextBackgroundColorPicker: false,
        handleShowOverlayTextColorPicker: jest.fn(),
        handleShowOverlayTextBackgroundColorPicker: jest.fn(),
        handleEnableEditOverlayText: jest.fn(),
        handleDisplay: jest.fn(),
        handlePositionAlignment: jest.fn()
    };

    renderWithProviders(<OverlayComponent {...{ ...customProps }}/> );

    const colorPicker = screen.getByTestId('colorpicker');

    await waitFor(async () => { 

        await userEvent.click(colorPicker)

        expect(colorPicker).toBeInTheDocument();
        expect(screen.getByTestId(/colorpicker/i)).toBeInTheDocument();

    });

});


test.skip('OverlayComponent: show overlaytext background color picker', async () =>  {  

    const customProps = {
        display: false,
        changeOverlayTextPosition: false,
        editOverlayText: false,
        showOverlayTextColorPicker: false,
        showOverlayTextBackgroundColorPicker: true,
        handleShowOverlayTextColorPicker: jest.fn(),
        handleShowOverlayTextBackgroundColorPicker: jest.fn(),
        handleEnableEditOverlayText: jest.fn(),
        handleDisplay: jest.fn(),
        handlePositionAlignment: jest.fn()
    };

    renderWithProviders(<OverlayComponent {...{ ...customProps }}/> );

    const colorPicker = screen.getByTestId('colorpicker');

    await waitFor(async () => { 

        await userEvent.click(colorPicker)

        expect(colorPicker).toBeInTheDocument();
        expect(screen.getByTestId(/colorpicker/i)).toBeInTheDocument();
    });
});


test('OverlayComponent: show overlaytext text input', async () =>  {  

    const user = userEvent.setup();

    const customProps = {
        display: false,
        changeOverlayTextPosition: false,
        editOverlayText: true,
        showOverlayTextColorPicker: false,
        showOverlayTextBackgroundColorPicker: true,
        handleShowOverlayTextColorPicker: jest.fn(),
        handleShowOverlayTextBackgroundColorPicker: jest.fn(),
        handleEnableEditOverlayText: jest.fn(),
        handleDisplay: jest.fn(),
        handlePositionAlignment: jest.fn()
    };

    renderWithProviders(<OverlayComponent {...{ ...customProps }}/> );

    const overlayTextInput = screen.getByTestId('overlayTextInput');

    await user.clear(overlayTextInput);

    await user.type(overlayTextInput, 'Alice');

    await waitFor(async () => { 

        expect((overlayTextInput as unknown as HTMLInputElement).value).toStrictEqual('Alice');

    });

});








// test('Engagement: ExistingMemberFormComponent', async () =>  {  
    
//     function setDisplayEngagementModal(prop: SetStateAction<boolean>) { 
//         console.log('prop', prop) 
//         return;
//     };

//     const customProps = {
//         sitename: '0001',
//         displayEngagementModal: true, 
//         engagementType: EngagementTypes.ExistingMember,
//         setDisplayEngagementModal,
//         formData: { sitename:'0001', isMember: false, id: '000' },
//         handleSubmit: jest.fn(), 
//         handleChange: jest.fn()
//     };

//     const formInputOnChangeResult: { id: number, name: string, value: string }[] = [];

//     const handleChange = (e: Event, id: number) => {
//         const { name, value } = e.target as HTMLInputElement;

//         if (!formInputOnChangeResult?.find(item => item?.name?.toLowerCase() === name?.toLowerCase()))
//         formInputOnChangeResult.splice(0, 0, { id, name, value })
//     };

//     renderWithProviders(<SiteMainModalFormComponent {...{ ...customProps }}/> );

//     const dataSet = [
//         { id: 0, label: /Email/i, value: 'ttttttttttttt@t.com', selector: 'input' },
//         { id: 1, label: /Phone Number/i, value: '9045551212', selector: 'input' },
//         { id: 2, label: /First Name/i, value: 'ttttttttttttt', selector: 'input' }
//     ];

//     await handleForms( { dataSet, handleChange });

//     const handleSubmit = (e: Event ) => {
//         e?.preventDefault()
//         expect(formInputOnChangeResult?.length).toBe(dataSet?.length);
//     };

//     expect(formInputOnChangeResult?.length).toBe(dataSet?.length);

//     dataSet.forEach(data => {
//         const result = formInputOnChangeResult?.find( input => input?.id === data?.id );
//         if ( result ) {
//             expect(result?.value).toBe(data?.value);
//         }
//     });

//     const submitFormButton = await screen.findByText(/Submit/i);

//     if ( submitFormButton ) {
//         submitFormButton.onclick = handleSubmit;
//         await userEvent.click(submitFormButton);
//     }
// });

// test('Engagement: PrayerRequestFormComponent', async () =>  {  

//     function setDisplayEngagementModal(prop: SetStateAction<boolean>) { 
//         console.log('prop', prop) 
//         return;
//     };

//     const customProps = {
//         sitename: '0001',
//         formData: {sitename:'0001', isMember: false, id: '000' },
//         displayEngagementModal: true, 
//         engagementType: EngagementTypes.PrayerRequest,
//         setDisplayEngagementModal,
//         handleSubmit: jest.fn(), 
//         handleChange: jest.fn()
//     };

//     const formInputOnChangeResult: { id: number, name: string, value: string }[] = [];

//     const handleChange = (e: Event, id: number) => {
//         const { name, value } = e.target as HTMLInputElement;

//         if (!formInputOnChangeResult?.find(item => item?.name?.toLowerCase() === name?.toLowerCase()))
//         formInputOnChangeResult.splice(0, 0, { id, name, value })
//     };

//     renderWithProviders(<SiteMainModalFormComponent {...{ ...customProps }}/> );
        
//     const dataSet = [
//         { id: 0, label: /Email/i, value: 'ttttttttttttt@t.com', selector: 'input' },
//         { id: 1, label: /Last Name/i, value: 'ttttttttttttt', selector: 'input' },
//         { id: 2, label: /Phone Number/i, value: '9045551212', selector: 'input' },
//         { id: 3, label: /First Name/i, value: 'ttttttttttttt', selector: 'input' },
//         { id: 4, label: /Prayer Request/i, value: 'ttttttttttttt', selector: 'textarea' }
//     ];

//     await handleForms( { dataSet, handleChange });

//     const handleSubmit = (e: Event ) => {
//         e?.preventDefault()
//          expect(formInputOnChangeResult?.length).toBe(dataSet?.length);
//     };

//     expect(formInputOnChangeResult?.length).toBe(dataSet?.length);

//     dataSet.forEach(data => {
//         const result = formInputOnChangeResult?.find( input => input?.id === data?.id );
//         if ( result ) {
//             expect(result?.value).toBe(data?.value);
//         }
//     });

//     const submitFormButton = await screen.findByText(/Submit/i);

//     if ( submitFormButton ) {
//         submitFormButton.onclick = handleSubmit;
//         await userEvent.click(submitFormButton);
//     }
// });