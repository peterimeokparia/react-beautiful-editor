import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import EditDiffGeneratorTestHelper from './editDiffGeneratorTestHelper';
import '@testing-library/jest-dom';


describe('Paragraph Node InputEvents. Generate Edit Difference', () => {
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
        jest.restoreAllMocks(); // Restore all mocks after each test
        if ( !document.body.contains(editableDiv) ) return;
        document.body.removeChild(editableDiv);
    });


    it('Test_001_Generate_Text_Edit_Diffs_Added_Text', async () => {

        const {
            paragraphNode,
            editDiffGenerator, 
            editProps
        } = await new EditDiffGeneratorTestHelper()
            .arrange_Test_001_Generate_Text_Edit_Diffs_Added_TextContent();

        const updatedText = `This appended text is the initial text!`;
        paragraphNode.textContent = updatedText; 
        const result = await editDiffGenerator!.getEditContentDiff( editProps, 0 );

        if ( result ) {

            const validateDiffResult = [
                {"added": false, "count": 2, "removed": false, "value": "This "}, 
                {"added": true, "count": 4, "removed": false, "value": "appended text "}, 
                {"added": false, "count": 8, "removed": false, "value": "is the initial text!"}
            ];

            expect( result ).toStrictEqual( validateDiffResult );
        }
    });


    it('Test_002_Generate_Text_Edit_Diffs_Removed_Text', async () => {

        const {
            paragraphNode,
            editDiffGenerator, 
            editProps
        } = await new EditDiffGeneratorTestHelper()
            .arrange_Test_001_Generate_Text_Edit_Diffs_Added_TextContent();

        const updatedText = `This is the text!`;
        paragraphNode.textContent = updatedText; 
        const result = await editDiffGenerator!.getEditContentDiff( editProps, 0 );

        if ( result ) {

            const validateDiffResult = [
                {"added": false, "count": 6, "removed": false, "value": "This is the "}, 
                {"added": false, "count": 2, "removed": true, "value": "initial "}, 
                {"added": false, "count": 2, "removed": false, "value": "text!"}
            ];

            expect( result ).toStrictEqual( validateDiffResult );
        }
    });


    it('Test_003_Generate_Text_Edit_Diffs_No_Change_In_Text', async () => {

        const {
            paragraphNode,
            editDiffGenerator, 
            editProps
        } = await new EditDiffGeneratorTestHelper()
            .arrange_Test_001_Generate_Text_Edit_Diffs_Added_TextContent();

        const updatedText = `This is the initial text!`;
        paragraphNode.textContent = updatedText; 
        const result = await editDiffGenerator!.getEditContentDiff( editProps, 0 );

        expect( result ).toBe( null );
    });

});





