import { getByTestId } from '@testing-library/dom';
import { MouseEventTestHelper } from "../../../editorParagraphNodeManager/listeners/editorParagraphNodeKeyBoardEventListener/tests/editorParagraphNodeEventListenerTestHelper/editorParagraphNodeEventListenerTestHelper";
import EditorCursorPositionManager from '../../../editorCursorPositionManager';
import EditorStateManager from '../../../editorStateManager';


export default class MolecularFormulaTestHelper extends MouseEventTestHelper {

    constructor() {
        super()
    }

    arrange_Test_001_HandleChemistryNode_Generate_a_chemical_formula_from_a_katexexpression() {
        try {
            document.body.innerHTML = `
                <div data-testid="editable-div" id="test-div" contenteditable="true">
                    <p id='first-paragraph' data-testid="first-paragraph-testId">'\\ce{2 H2 + O2 -> 2 H2O}'</p>
                </div>
            `;

            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const editorCursorPositionManager = new EditorCursorPositionManager();

            const range = document.createRange();
            range.setStart(paragraphNode!.firstChild!, 0)
            range.setEnd(paragraphNode!.firstChild!, paragraphNode.textContent.length);

            const selection = document.getSelection()!;
            selection?.removeAllRanges();
            selection?.addRange( range );

            // const mockSelection = jest.spyOn(document, 'getSelection').mockReturnValue(selection);
            // const mockRange = jest.spyOn(selection, 'getRangeAt').mockReturnValue(range);
            const mockCursorSelection = jest.spyOn(editorCursorPositionManager?.cursorSelection, 'getCursorSelection').mockReturnValue(selection);
            const mockCursorRange = jest.spyOn(editorCursorPositionManager?.cursorSelection, 'getCursorSelectionRange').mockReturnValue(range);

            return {

                range,
                selection,
                mockCursorSelection,
                mockCursorRange,
                editorCursorPositionManager,
                paragraphNode,
                editor: editableDiv

            }

            
        } catch (error) {
            console.log('arrange_Test_HandleChemNode', error)
            throw error;
        }
    }

}