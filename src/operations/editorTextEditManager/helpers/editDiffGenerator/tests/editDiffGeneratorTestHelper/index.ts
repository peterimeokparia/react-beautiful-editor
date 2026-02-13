import type { TextEditProps } from "../../../../../../types";
import { EditOperationElementTypeEnum } from "../../../../../../enums";
import { getByTestId } from "@testing-library/dom";
import DomNodeSelectionTestHelper from "../../../../../../testHelpers/domNodeSelectionTestHelper";
import EditorTextEditManager from "../../../..";
import EditorCursorPositionManager from "../../../../../editorCursorPositionManager";
import EditorStateManager from '../../../../../editorStateManager';
import EditDiffGenerator from "../..";


export default class EditDiffGeneratorTestHelper extends DomNodeSelectionTestHelper {

    private cursorManager: EditorCursorPositionManager;
    protected textEditsManager: EditorTextEditManager | undefined;
    protected editDiffGenerator: EditDiffGenerator | undefined;

    constructor(){
        super();
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
            </div>
        `;
        this.cursorManager = new EditorCursorPositionManager( new EditorStateManager() );
        this.editDiffGenerator = new EditDiffGenerator();
    }

    
    async arrange_Test_001_Generate_Text_Edit_Diffs_Added_TextContent() {
        try {
            document.body.innerHTML = `
                <div data-testid="editable-div" id="test-div" contenteditable="true">
                </div>
            `;
        
            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.createElement('p');
            paragraphNode.id = 'first-paragraph';
            paragraphNode.textContent = 'This is the initial text!';
            editableDiv.appendChild(paragraphNode);

            const mockRange = this.handleMockRange(paragraphNode!, 0, paragraphNode!, paragraphNode?.textContent.length);
            const mockSelection = this.handleMockSelection(mockRange);
            const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);

            this.textEditsManager = new EditorTextEditManager(
                `testAuthorId`,
                this.cursorManager
            );

            const cursorManagerSpy = jest.spyOn(this.cursorManager!, 'cursorPosition', 'get').mockReturnValue({ node: paragraphNode, caretOffset: 5 });
            const isEditOperation = this.textEditsManager.isEditOperation( mockRange, paragraphNode, this.cursorManager );
            const initialTextContent = `This is the initial text!`; 

            const editProps: TextEditProps = {
              author: `testAuthorId`,
              type: EditOperationElementTypeEnum.Text,
              initialTextContent, 
              paragraphId: paragraphNode.id,
              startOffset: 5,
              endOffset: 5
            };

            return { editor: editableDiv, cursorManager: this.cursorManager, paragraphNode, mockRange, mockCreateRange, mockSelection,
                cursorManagerSpy, textEditsManager: this.textEditsManager, isEditOperation,
                editDiffGenerator: this.editDiffGenerator, editProps
            };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }
}