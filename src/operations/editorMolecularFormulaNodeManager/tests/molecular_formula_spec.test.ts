import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId,  fireEvent } from '@testing-library/dom';
import MolecularFormulaTestHelper from './molecularFormulaTestHelper';
import EditorMolecularFormulaNodeManager from '..';
import '@testing-library/jest-dom';



describe('Paragraph Node Molecular Formula. Handle Katex & Latex Notations.', () => {
    let editableDiv: HTMLElement;
    let paragraphMolecularFormulaNodeManager: EditorMolecularFormulaNodeManager;

    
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


    it('Test_001_HandleChemistryNode_Generate_a_chemical_formula_from_a_katex_expression', async () => {

        const {

            range,
            selection,
            // mockSelection,
            mockCursorSelection,
            mockCursorRange,
            editorCursorPositionManager,
            // mockRange,
            paragraphNode,
            editor

        } = new MolecularFormulaTestHelper()
            .arrange_Test_001_HandleChemistryNode_Generate_a_chemical_formula_from_a_katexexpression();

        paragraphNode!.focus();

        paragraphMolecularFormulaNodeManager = new EditorMolecularFormulaNodeManager();

        paragraphMolecularFormulaNodeManager.handleChemNode(
            editorCursorPositionManager
        );

        const clickEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            button: 0   // Left mouse button
        });

     
        // Dispatch the custom event
        fireEvent(paragraphNode, clickEvent);

        console.log('range fire Event', selection.toString(), range.toString(), ( editor.childNodes[1].childNodes[1] as unknown as HTMLElement ).innerHTML)

        expect( mockCursorSelection ).toHaveBeenCalled();
        expect( mockCursorSelection ).toHaveBeenCalledTimes( 1 );
        expect( mockCursorRange ).toHaveBeenCalled();
        expect( mockCursorRange ).toHaveBeenCalledTimes( 1 );
        expect(( editor.childNodes[1].childNodes[1] as unknown as HTMLElement ).innerHTML.includes('class="katex"')).toBe(true);
        expect(( editor.childNodes[1].childNodes[1] as unknown as HTMLElement ).innerHTML.includes('class="katex-html')).toBe(true)
        expect( (paragraphNode.childNodes[1] as  unknown as HTMLElement)?.id.includes('katex-span-node-') ).toBe( true );
        expect( range.toString() ).toStrictEqual( "′\\ce2H2+O2−>2H2O′" );

    });


 });
