import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId, waitFor } from '@testing-library/dom';
import TextEditsTestHelper from './textEditsTestHelper';
import EditorParagraphNodeInputEventListener from '..';
import '@testing-library/jest-dom';


describe('Paragraph Node InputEvents. Track Edits', () => {
    let editableDiv: HTMLElement;
    let paragraphInputEventListener: EditorParagraphNodeInputEventListener;

    
    beforeEach(() => {  
        // Set up a simple DOM structure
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
        jest.restoreAllMocks(); // Restore all mocks after each test

        if ( !document.body.contains(editableDiv) ) return;
        document.body.removeChild(editableDiv);
    });


    it('Test_003_Enter_Some_Text_And_Track_A_Single_Edit_Made_By_The_Author', async () => { 
        const {
            textEditsManager,
            cursorManager,
            document,
            addNewTextEditMock,
            mockIsEditOperation,
            paragraphNode,
            editorCurrentAuthorEditorStateValidator,
            webSocketManager
        } = await new TextEditsTestHelper()
            .arrange_Test_003_Enter_Some_Text_And_Track_A_Single_Edit_Made_By_The_Author();
     
        const editor = document.getElementById('test-div')!;
        const paragraph = document.getElementById('first-paragraph')!;

        paragraphInputEventListener = new EditorParagraphNodeInputEventListener(`testAuthorId`, editor,
            textEditsManager,
            cursorManager,
            webSocketManager
        );

        await paragraphInputEventListener.trackEditsByAuthor();
 
        // Create and dispatch a real InputEvent to simulate user typing into the paragraph
        const firstEdit = 'append text';
        const inputEvent = new InputEvent('input', {
            data: `Initial ${firstEdit} content:`,
            bubbles: true,
            composed: true,
            inputType: 'insertText'
        });

        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p data-testid="paragraph-node" id="first-paragraph" />${(inputEvent as unknown as InputEvent)?.data}</p>
            </div>
        `;

        paragraph.dispatchEvent(inputEvent);

         if ( !paragraphNode ) { expect(paragraphNode).not.toBe(undefined) }; 

         await waitFor(() => {

            const resultEditsState = textEditsManager.editorCurrentAuthorEditorState[0];
            const editsStateValidation = editorCurrentAuthorEditorStateValidator[0];

            const resultEdits = textEditsManager.editorCurrentAuthorEditorState[0]?.edits;
            const editsValidation = editorCurrentAuthorEditorStateValidator[0]?.edits;
            
            expect( addNewTextEditMock ).toHaveBeenCalled();
            expect( addNewTextEditMock ).toHaveBeenCalledTimes( 1 );
            expect( mockIsEditOperation ).toHaveBeenCalledTimes( 1 );
            expect( resultEditsState ).toStrictEqual( editsStateValidation );
            expect( resultEdits ).toStrictEqual( editsValidation );    
        });
    });


    it('Test_004_Should_Update_An_Existing_Set_Of_Edits_For_The_Current_Author_On_Input_Event', async () => {
         const {
            textEditsManager,
            cursorManager,
            document,
            mockIsEditOperation,
            paragraphNode,
            editorCurrentAuthorEditorStateValidatorProp,
            mockUpdateExistingEditsByAuthor,
            webSocketManager
        } = await new TextEditsTestHelper()
            .arrange_Test_004_Should_Update_An_Existing_Set_Of_Edits_For_The_Current_Author_On_Input_Event();
     
        const editor = document.getElementById('test-div')!;
        const paragraph = document.getElementById('first-paragraph')!;

        paragraphInputEventListener = new EditorParagraphNodeInputEventListener(`testAuthorId`, editor,
            textEditsManager,
            cursorManager,
            webSocketManager
        );

        await paragraphInputEventListener.trackEditsByAuthor();
 
        // Create and dispatch a real InputEvent to simulate user typing into the paragraph
        const updatedText  = `test content updated text input first-paragraph`;
        const firstEdit = 'append text';
        const inputEvent = new InputEvent('input', {
            data: `Initial   ${updatedText} ${firstEdit} content: `,
            bubbles: true,
            composed: true,
            inputType: 'insertText'
        });

        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p data-testid="paragraph-node" id="first-paragraph" />${(inputEvent as unknown as InputEvent)?.data}</p>
            </div>
        `;

        paragraph.dispatchEvent( inputEvent );

         if ( !paragraphNode ) { expect(paragraphNode).not.toBe(undefined) }; 

         await waitFor(() => {

            const resultEditsState = textEditsManager.editorCurrentAuthorEditorState[0];
            const editsStateValidation = editorCurrentAuthorEditorStateValidatorProp[0];
            const resultEdits = textEditsManager.editorCurrentAuthorEditorState[0]?.edits;
            const editsValidation = editorCurrentAuthorEditorStateValidatorProp[0]?.edits;

        
            expect( mockUpdateExistingEditsByAuthor ).toHaveBeenCalled();
            expect( mockUpdateExistingEditsByAuthor ).toHaveBeenCalledTimes( 1 );
            expect( mockIsEditOperation ).toHaveBeenCalledTimes( 1 );
            expect( resultEdits.length ).toBe( 2 ); 
            expect( resultEdits[1].editDiff.length ).toBe( 6 );   
            expect( resultEditsState ).toStrictEqual( editsStateValidation );
            expect( resultEdits ).toStrictEqual( editsValidation );    
        });

    });

});





