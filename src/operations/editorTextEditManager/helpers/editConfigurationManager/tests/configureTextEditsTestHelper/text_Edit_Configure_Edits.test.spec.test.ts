import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import ConfigureTextEditsTestHelper from '.';
import '@testing-library/jest-dom';


describe('Paragraph Node InputEvents. Configure edits by author', () => {
    let editableDiv: HTMLElement;

    beforeEach(() => {  

        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p id='first-paragraph' data-testid="first-paragraph-testId"> </p>
            </div>
        `;

        editableDiv = getByTestId(document.body, 'editable-div');
        const paragraphNode = document.createElement('p');
        paragraphNode.id = 'first-paragraph';
        editableDiv.appendChild(paragraphNode);
    });


    afterEach(() => {
        jest.restoreAllMocks();
        if ( !document.body.contains(editableDiv) ) return;
        document.body.removeChild(editableDiv);
    });


    it('Test_001__Configure_Editor_Edit_State_To_Save_New_CurrentAuthorEditorState_And_New_Edits', async () => {

        const {
            paragraphNode,
            editConfigurationManager,
            editProps,
            generatedCurrentAuthorEditorState
        } = await new ConfigureTextEditsTestHelper()
         .arrange_Test_001_Generate_Configured_Edit_State_To_Save();

        const updatedText = `This appended text is the initial text!`;
        paragraphNode.textContent = updatedText; 
    
        const result = await editConfigurationManager.generateCurrentAuthorEditorState( editProps );

        expect( result !== undefined ).toBe( true );
        expect( result ).toStrictEqual( generatedCurrentAuthorEditorState );
        expect( result?.edits.length ).toBe( 1 );

    });


    it('Test_002__Configure_Editor_Edit_State_To_Save_To_Existing_CurrentAuthorEditorState_And_Existing_Edits', async () => {

        const {
            editConfigurationManager,
            editProps,
            generatedCurrentAuthorEditorStateProp, 
            generatedCurrentAuthorEditorStateResultValidation,
        } = await new ConfigureTextEditsTestHelper()
            .arrange_Test_002__Configure_Editor_Edit_State_To_Save_To_Existing_CurrentAuthorEditorState_And_Existing_Edits();

        const updatedText = `This appended text is the second update!`;

        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p id='first-paragraph' data-testid="first-paragraph-testId">${updatedText}</p>
            </div>
        `;

       const result = await editConfigurationManager.generateCurrentAuthorEditorState( editProps, generatedCurrentAuthorEditorStateProp );
        
        expect( result !== undefined ).toBe( true );
        expect( result ).toStrictEqual( generatedCurrentAuthorEditorStateResultValidation );
        expect( result ).toStrictEqual( generatedCurrentAuthorEditorStateProp );
        expect( result?.edits.length ).toBe( 2 );

        const addedContentLength = result?.edits[1].editDiff.filter(edits => edits.added === true)?.length;
        expect( addedContentLength ).toBe( 2 );
        
        const removedContentLength = result?.edits[1].editDiff.filter(edits => edits.removed === true)?.length;
        expect( removedContentLength ).toBe( 2 );
    });

});





