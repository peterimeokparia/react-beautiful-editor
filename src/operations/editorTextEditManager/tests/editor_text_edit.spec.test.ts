import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import TextEditsTestHelper from '../../editorParagraphNodeManager/listeners/editorParagraphNodeInputEventListener/tests/textEditsTestHelper';
import '@testing-library/jest-dom';



describe('Paragraph Node InputEvents. Track Edits', () => {
    let editableDiv: HTMLElement;
  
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


    it('Test_001_Determine_If_It_Is_An_Edit_Operation', () => {

        const {
            textEditsManager,
            cursorManager,
            cursorManagerSpy,
            paragraphNode, 
            mockRange
        } = new TextEditsTestHelper().arrange_Test_001_Determine_If_It_Is_An_Edit_Operation();

        const result = textEditsManager.isEditOperation( mockRange, paragraphNode!, cursorManager );

        expect(result).toBe( true );
        expect(cursorManagerSpy).toHaveBeenCalled();
        expect(cursorManagerSpy).toHaveBeenCalledTimes(1);
        expect(cursorManager!.cursorCaret.cursorPosition!).toStrictEqual({ node: paragraphNode, caretOffset: 5 });

    });
    


    it('Test_002_Check_For_Saved_Edits', () => {

        const {
            textEditsManager,
            sessionStorageKeyMock,
            paragraphNode, 
            savedEditsMock,
            author
        } = new TextEditsTestHelper()
            .arrange_Test_002_Check_For_Saved_Edits();

        const result = textEditsManager.checkForSavedEditState( paragraphNode?.id! );

        expect( result !== undefined ).toBe( true );
        expect( savedEditsMock ).toHaveBeenCalled();
        expect( sessionStorageKeyMock ).toHaveBeenCalled();
        expect ( textEditsManager.sessionStorageKey ).toStrictEqual(  `editState-${paragraphNode.id}-${author!}`  ); 
        
        const edits = [{
            author: 'testAuthorId',
            type: 0,
            initialTextContent: '',
            paragraphId: 'first-paragraph',
            editDiff: [],
            startOffset: 10,
            endOffset: 15
        }];
        const savedEditorEditState = {
            author: 'testAuthorId',
            timeStamp: 1000,
            paragraphId: 'first-paragraph',
            edits,
            sessionStorageKey: 'editState-first-paragraph-testAuthorId'
        };

        expect( textEditsManager.editorCurrentAuthorEditorState ).toStrictEqual( savedEditorEditState );
    });


    it('arrange_Test_003_Enter_Some_Text_And_Track_A_Single_Edit_Made_By_The_Author', async () => { 

        const {
            textEditsManager,
            document,
            paragraphNode,
            editorCurrentAuthorEditorStateValidator
        } = await new TextEditsTestHelper()
            .arrange_Test_003_Enter_Some_Text_And_Track_A_Single_Edit_Made_By_The_Author();
     

        const firstEdit = 'append text';

        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p data-testid="paragraph-node" id="first-paragraph" />Initial ${firstEdit} content:</p>
            </div>
        `;

        const startOffset = textEditsManager.initialTextContent[0].offset;

        await textEditsManager.addNewEditByAuthor( paragraphNode?.id!, startOffset );

        const resultEditsState = textEditsManager.editorCurrentAuthorEditorState[0];
        const editsStateValidation = editorCurrentAuthorEditorStateValidator[0];
        const resultEdits = textEditsManager.editorCurrentAuthorEditorState[0]?.edits;
        const editsValidation = editorCurrentAuthorEditorStateValidator[0]?.edits;
            
        expect( resultEditsState.edits.length ).toBe( 1 );
        expect( resultEditsState ).toStrictEqual( editsStateValidation );
        expect( resultEdits ).toStrictEqual( editsValidation );  
 
    });


    it('Test_004_Should_Update_An_Existing_Set_Of_Edits_For_The_Current_Author_On_Input_Event', async () => {

         const {
            textEditsManager,
            document,
            paragraphNode,
            editorCurrentAuthorEditorStateValidatorProp,
        } = await new TextEditsTestHelper()
            .arrange_Test_004_Should_Update_An_Existing_Set_Of_Edits_For_The_Current_Author_On_Input_Event();
     
       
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

        const startOffset = textEditsManager.initialTextContent[0].offset;

        await textEditsManager.updateExistingEditsByAuthor(  editorCurrentAuthorEditorStateValidatorProp[0],  paragraphNode?.id!, startOffset );

        const resultEditsState = textEditsManager.editorCurrentAuthorEditorState[0];
        const editsStateValidation = editorCurrentAuthorEditorStateValidatorProp[0];
        const resultEdits = textEditsManager.editorCurrentAuthorEditorState[0]?.edits;
        const editsValidation = editorCurrentAuthorEditorStateValidatorProp[0]?.edits;

        expect( resultEdits.length ).toBe( 2 ); 
        expect( resultEdits[1].editDiff.length ).toBe( 6 );   
        expect( resultEditsState ).toStrictEqual( editsStateValidation );
        expect( resultEdits ).toStrictEqual( editsValidation );    

    });

});





