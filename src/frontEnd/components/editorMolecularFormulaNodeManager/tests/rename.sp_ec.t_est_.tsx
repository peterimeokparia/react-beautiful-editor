//import { MouseEventTestHelper } from '../../editorParagraphNodeKeyBoardEventListener/tests/editorParagraphNodeEventListenerTestHelper/editorParagraphNodeEventListenerTestHelper';
//import type { IMessageData, SerializedSelectionType } from '../../../../../types';
//import { MouseEventTestHelper } from '../../editorParagraphNodeManager/listeners/editorParagraphNodeKeyBoardEventListener/tests/editorParagraphNodeEventListenerTestHelper/editorParagraphNodeEventListenerTestHelper';
// import { render } from '@testing-library/react';
import { it, describe, beforeEach,  jest, afterEach } from '@jest/globals';
import { getByTestId,  fireEvent } from '@testing-library/dom';
import MolecularFormulaTestHelper from '../../../../operations/editorMolecularFormulaNodeManager/tests/molecularFormulaTestHelper';
import EditorMolecularFormulaNodeManager from '../../../../operations/editorMolecularFormulaNodeManager';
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

            mockRangeEditorSelectorManager,
            paragraphNode

        } = new MolecularFormulaTestHelper()
            .arrange_Test_001_HandleChemistryNode_Generate_a_chemical_formula_from_a_katexexpression();

        paragraphNode!.focus();

        paragraphMolecularFormulaNodeManager = new EditorMolecularFormulaNodeManager();

        paragraphMolecularFormulaNodeManager.handleChemNode(
            mockRangeEditorSelectorManager
        );

        const clickEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            button: 0,    // Left mouse button
        });

        // Dispatch the custom event
        fireEvent(paragraphNode, clickEvent);

    });


 });
