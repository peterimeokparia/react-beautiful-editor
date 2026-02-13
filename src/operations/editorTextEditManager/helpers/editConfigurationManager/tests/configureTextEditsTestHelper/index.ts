import type { TextEditProps } from "../../../../../../types";
import { EditOperationElementTypeEnum } from "../../../../../../enums";
import { getByTestId } from "@testing-library/dom";
import DomNodeSelectionTestHelper from "../../../../../../testHelpers/domNodeSelectionTestHelper";
import EditorTextEditManager from "../../../..";
import EditorCursorPositionManager from "../../../../../editorCursorPositionManager";
import EditorStateManager from '../../../../../editorStateManager';
import EditConfigurationManager from "../..";


export default class ConfigureTextEditsTestHelper extends DomNodeSelectionTestHelper {

    private cursorManager: EditorCursorPositionManager;
    protected textEditsManager: EditorTextEditManager | undefined;

    constructor(){
        super();
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
            </div>
        `;
        this.cursorManager = new EditorCursorPositionManager( new EditorStateManager() );
    }

    private editDiff =  [
        { count: 2, added: false, removed: false, value: 'This ' },
        { count: 4, added: true, removed: false, value: 'appended text ' },
        {
            count: 8,
            added: false,
            removed: false,
            value: 'is the initial text!'
        }
    ];
    
    private generatedCurrentAuthorEditorStateProp =  {
        author: 'testAuthorId',
        type: EditOperationElementTypeEnum.Text,
        initialTextContent: 'This is the initial text!',
        paragraphId: 'first-paragraph',
        startOffset: 5,
        endOffset: 5,
        edits: [
            {
                author: 'testAuthorId',
                type: EditOperationElementTypeEnum.Text,
                initialTextContent: 'This is the initial text!',
                paragraphId: 'first-paragraph',
                startOffset: 5,
                endOffset: 5,
                editDiff: this.editDiff
            }
        ],
        timeStamp: 1000,
        sessionStorageKey: 'editState-first-paragraph-testAuthorId'
    };


    async arrange_Test_001_Generate_Configured_Edit_State_To_Save() {
        try {
            jest.spyOn(Date, 'now')
                .mockImplementation(() => 1000);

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

            const editConfigurationManager= new EditConfigurationManager();

            this.textEditsManager = new EditorTextEditManager(
                `testAuthorId`,
                this.cursorManager
            );
            
            const cursorManagerSpy = jest.spyOn(this.cursorManager!, 'cursorPosition', 'get').mockReturnValue({ node: paragraphNode, caretOffset: 5 });
            const isEditOperation = this.textEditsManager.isEditOperation( mockRange, paragraphNode, this.cursorManager );
            const initialTextContentMock = jest.spyOn(this.textEditsManager!, 'initialTextContent', 'get').mockReturnValue([ {text: paragraphNode.textContent, offset: 5 }]);
            
            const editProps: TextEditProps = {
              author: `testAuthorId`,
              type: EditOperationElementTypeEnum.Text,
              initialTextContent: paragraphNode.textContent, 
              paragraphId: paragraphNode.id,
              startOffset: 5,
              endOffset: 5 // update
            };

            return { editor: editableDiv, cursorManager: this.cursorManager, paragraphNode, mockRange, mockCreateRange, mockSelection,
                cursorManagerSpy, textEditsManager: this.textEditsManager, isEditOperation, initialTextContentMock, 
                editConfigurationManager: editConfigurationManager, editProps, 
                editDiff: this.editDiff, 
                generatedCurrentAuthorEditorState: this.generatedCurrentAuthorEditorStateProp
            };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }


    private ediff2 =  [
        {
            count: 10,
            added: false,
            removed: false,
            value: 'This appended text is the '
        },
        { count: 1, added: false, removed: true, value: 'initial' },
        { count: 1, added: true, removed: false, value: 'second' },
        { count: 1, added: false, removed: false, value: ' ' },
        { count: 1, added: false, removed: true, value: 'text' },
        { count: 1, added: true, removed: false, value: 'update' },
        { count: 1, added: false, removed: false, value: '!' }
    ];


    private generatedCurrentAuthorEditorStateProp2 =  {
        author: 'testAuthorId',
        type: EditOperationElementTypeEnum.Text,
        initialTextContent: 'This is the initial text!',
        paragraphId: 'first-paragraph',
        startOffset: 5,
        endOffset: 5,
        edits: [
            {
                author: 'testAuthorId',
                type: EditOperationElementTypeEnum.Text,
                initialTextContent: 'This is the initial text!',
                paragraphId: 'first-paragraph',
                startOffset: 5,
                endOffset: 5,
                editDiff: this.editDiff
            }
        ],
        timeStamp: 1000,
        sessionStorageKey: 'editState-first-paragraph-testAuthorId'
    };


    private generatedCurrentAuthorEditorStatePropValidation =  {
        author: 'testAuthorId',
        type: EditOperationElementTypeEnum.Text,
        initialTextContent: 'This is the initial text!',
        paragraphId: 'first-paragraph',
        startOffset: 5,
        endOffset: 5,
        edits: [
            {
                author: 'testAuthorId',
                type: EditOperationElementTypeEnum.Text,
                initialTextContent: 'This is the initial text!',
                paragraphId: 'first-paragraph',
                startOffset: 5,
                endOffset: 5,
                editDiff: this.editDiff
            },
            {
                author: 'testAuthorId',
                type: EditOperationElementTypeEnum.Text,
                initialTextContent: 'This appended text is the initial text!',
                paragraphId: 'first-paragraph',
                startOffset: 5,
                endOffset: 5,
                editDiff: this.ediff2
            }
        ],
        timeStamp: 1000,
        sessionStorageKey: 'editState-first-paragraph-testAuthorId'
    };


    async arrange_Test_002__Configure_Editor_Edit_State_To_Save_To_Existing_CurrentAuthorEditorState_And_Existing_Edits() {
        try {
            jest.spyOn(Date, 'now')
                .mockImplementation(() => 1000);

            document.body.innerHTML = `
                <div data-testid="editable-div" id="test-div" contenteditable="true">
                </div>
            `;
        
            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.createElement('p');
            paragraphNode.id = 'first-paragraph';
            paragraphNode.textContent = 'This appended text is the initial text!';
            editableDiv.appendChild(paragraphNode);

            const result = await this.arrange_Test_001_Generate_Configured_Edit_State_To_Save();

            result.editProps.initialTextContent = 'This appended text is the initial text!';

            return { 
                ...result, paragraphNode, 
                generatedCurrentAuthorEditorStateProp: this.generatedCurrentAuthorEditorStateProp2,
                generatedCurrentAuthorEditorStateResultValidation: this.generatedCurrentAuthorEditorStatePropValidation
            };

        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }

}
