import type { ICurrentAuthorEditorState, IEditDiff, IEdits } from "../../../../../../types";
import { getByTestId } from "@testing-library/dom";
import { EditOperationElementTypeEnum } from "../../../../../../enums";
import DomNodeSelectionTestHelper from "../../../../../../testHelpers/domNodeSelectionTestHelper";
import EditorTextEditManager from "../../../../../editorTextEditManager";
import EditorCursorPositionManager from "../../../../../editorCursorPositionManager";
import * as myNodeTraversalModule from '../../../../../../helpers/nodeTraversal';


export default class TextEditsTestHelper extends DomNodeSelectionTestHelper {

    private author: string;
    private cursorManager: EditorCursorPositionManager;
    protected textEditsManager: EditorTextEditManager | undefined;
    editor: HTMLElement;

    constructor(){
        super();
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
            </div>
        `;
        this.author = `testAuthorId`;
        this.editor = document.body;
        this.cursorManager = new EditorCursorPositionManager( );
    }

    arrange_Test_001_Determine_If_It_Is_An_Edit_Operation() {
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

            const { webSocketManager } = this.handleWebsocketMock();

            const mockRange = this.handleMockRange(paragraphNode!, 0, paragraphNode!, paragraphNode?.textContent.length);
            const mockSelection = this.handleMockSelection(mockRange);
            const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);

            this.textEditsManager = new EditorTextEditManager(
                this.author,
                this.cursorManager
            );

            const cursorManagerSpy = jest.spyOn(this.cursorManager!.cursorCaret, 'cursorPosition', 'get').mockReturnValue({ node: paragraphNode, caretOffset: 5 });

            return { editor: editableDiv, cursorManager: this.cursorManager, paragraphNode, mockRange, mockCreateRange, mockSelection,
                cursorManagerSpy, textEditsManager: this.textEditsManager, webSocketManager
             };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }


    arrange_Test_002_Check_For_Saved_Edits() {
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

            const { webSocketManager } = this.handleWebsocketMock();

            const mockRange = this.handleMockRange(paragraphNode!, 0, paragraphNode!, paragraphNode?.textContent.length);
            const mockSelection = this.handleMockSelection(mockRange);
            const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);

            this.textEditsManager = new EditorTextEditManager(
                this.author,
                this.cursorManager
            );

            this.handleSessionStorageMock();

            const sessionStorageKeyMock = jest.spyOn( this.textEditsManager!, 'sessionStorageKey', 'get' ).mockReturnValue(`editState-${paragraphNode.id}-${this.author!}`);

            const edits : IEdits = {
                author: this.author,
                type: EditOperationElementTypeEnum.Text,
                initialTextContent: ``, 
                paragraphId: paragraphNode?.id,
                editDiff: [] as unknown as IEditDiff[],
                startOffset: 10,
                endOffset: 15
            };

            const sessionStorageKey = `editState-${paragraphNode.id}-${this.author!}`;

            const currentEditorState : ICurrentAuthorEditorState = {
                author: this.author,
                timeStamp: Date.now(),
                paragraphId: paragraphNode?.id,
                edits: [ edits ],
                sessionStorageKey
            };

            sessionStorage.setItem(sessionStorageKey, JSON.stringify( currentEditorState ));

            const savedEditsMock = jest.spyOn( this.textEditsManager!, 'checkForSavedEditState' );
            return { editor: editableDiv, cursorManager: this.cursorManager, paragraphNode, mockRange, mockCreateRange, mockSelection,
                savedEditsMock, textEditsManager: this.textEditsManager, sessionStorageKeyMock, author: this.author, sessionStorageKey,
                webSocketManager
             };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }


    private edits = {
      author: 'testAuthorId',
      type: 0,
      initialTextContent: 'Initial content:',
      paragraphId: 'first-paragraph',
      startOffset: 8,
      endOffset: 8,
      editDiff: [
        { count: 2, added: false, removed: false, value: 'Initial ' },
        { count: 4, added: true, removed: false, value: 'append text ' },
        { count: 2, added: false, removed: false, value: 'content:' }
      ]
    };

    private editorCurrentAuthorEditorStateValidator = [
      {
        author: 'testAuthorId',
        type: 0,
        initialTextContent: 'Initial content:',
        paragraphId: 'first-paragraph',
        startOffset: 8,
        endOffset: 8,
        edits: [ this.edits ],
        timeStamp: 1000,
        sessionStorageKey: 'editState-first-paragraph-testAuthorId'
      }
    ];


    async arrange_Test_003_Enter_Some_Text_And_Track_A_Single_Edit_Made_By_The_Author() {
        try {
            jest.spyOn(Date, 'now')
                .mockImplementation(() => 1000);

            let initialTextContent = 'Initial content:';
            document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p data-testid="paragraph-node" id="first-paragraph" />${initialTextContent}</p>
            </div>
            `;
            
            this.editor = document.body;
        
            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const nodeToInsert = document.createElement('span');
            (nodeToInsert as unknown as HTMLElement).id = 'cursor';
            nodeToInsert.textContent = '\u200B';

            const mockRange = this.handleMockRange( paragraphNode, 0, paragraphNode, paragraphNode.textContent.length );
            const mockSelection = this.handleMockSelection( mockRange );
            const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
            const mockGetNodeIdByNodeName = jest.spyOn(myNodeTraversalModule, 'getNodeIdByNodeName').mockReturnValue('first-paragraph');

            this.textEditsManager = new EditorTextEditManager(
                 this.author,
                this.cursorManager
            );

            const { webSocketManager } = this.handleWebsocketMock();

            const mockIsEditOperation = jest.spyOn(this.textEditsManager, 'isEditOperation').mockReturnValue(true);
            const cursorManagerSpy = jest.spyOn(this.cursorManager!.cursorCaret, 'cursorPosition', 'get').mockReturnValue({ node: paragraphNode, caretOffset: 8 });
            const addNewTextEditMock = jest.spyOn(this.textEditsManager!, 'addNewEditByAuthor');
            const mockinItialTextContent = jest.spyOn(this.textEditsManager, 'initialTextContent', 'get').mockReturnValue( [{text: 'Initial content:', offset: 8 }] );
            const textEditsManager = this.textEditsManager;

            return { cursorManagerSpy, editor: editableDiv, mockGetNodeIdByNodeName, mockCreateRange, 
                mockRange, mockSelection, textEditsManager, initialTextContent, document, addNewTextEditMock,
                mockIsEditOperation, cursorManager: this.cursorManager, paragraphNode, mockinItialTextContent,
                editorCurrentAuthorEditorStateValidator: this.editorCurrentAuthorEditorStateValidator, webSocketManager
            };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }


    private editsProp = {
      author: 'testAuthorId',
      type: EditOperationElementTypeEnum.Text,
      initialTextContent: 'Initial content:',
      paragraphId: 'first-paragraph',
      startOffset: 8,
      endOffset: 8,
      editDiff: [
        { count: 2, added: false, removed: false, value: 'Initial ' },
        { count: 4, added: true, removed: false, value: 'append text ' },
        { count: 2, added: false, removed: false, value: 'content:' }
      ]
    };
    

    private editorCurrentAuthorEditorStateValidatorProp = [
      {
        author: 'testAuthorId',
        type: EditOperationElementTypeEnum.Text,
        initialTextContent: 'Initial content:',
        paragraphId: 'first-paragraph',
        startOffset: 8,
        endOffset: 8,
        edits: [ this.editsProp ],
        timeStamp: 1000,
        sessionStorageKey: 'editState-first-paragraph-testAuthorId'
      }
    ];

    
    async arrange_Test_004_Should_Update_An_Existing_Set_Of_Edits_For_The_Current_Author_On_Input_Event() {
        try {

            jest.spyOn(Date, 'now')
             .mockImplementation(() => 1000);

            let initialTextContent = 'Initial content:';
            document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p data-testid="paragraph-node" id="first-paragraph" />${initialTextContent}</p>
            </div>
            `;
            
            this.editor = document.body;
        
            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const nodeToInsert = document.createElement('span');
            (nodeToInsert as unknown as HTMLElement).id = 'cursor';
            nodeToInsert.textContent = '\u200B';

            const mockRange = this.handleMockRange( paragraphNode, 0, paragraphNode, paragraphNode.textContent.length );
            const mockSelection = this.handleMockSelection( mockRange );
            const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
            const mockGetNodeIdByNodeName = jest.spyOn(myNodeTraversalModule, 'getNodeIdByNodeName').mockReturnValue('first-paragraph');

            this.textEditsManager = new EditorTextEditManager(
                 this.author,
                this.cursorManager
            );

            const { webSocketManager } = this.handleWebsocketMock();

            const mockSessionStorageKey = jest.spyOn(this.textEditsManager!, 'sessionStorageKey', 'get').mockReturnValue(`editState-${paragraphNode?.id}-${this.author!}`);
            const mockIsEditOperation = jest.spyOn(this.textEditsManager, 'isEditOperation').mockReturnValue(true);
            const savedEditsMock = jest.spyOn( this.textEditsManager!, 'checkForSavedEditState' ).mockReturnValue( this.editorCurrentAuthorEditorStateValidatorProp );
            const mockUpdateExistingEditsByAuthor = jest.spyOn( this.textEditsManager!, 'updateExistingEditsByAuthor' );
            const cursorManagerSpy = jest.spyOn(this.cursorManager!.cursorCaret, 'cursorPosition', 'get').mockReturnValue({ node: paragraphNode, caretOffset: 8 });
            const firstEdit = 'append text';
            const mockinItialTextContent = jest.spyOn(this.textEditsManager, 'initialTextContent', 'get').mockReturnValue( [{text: `Initial ${firstEdit} content:`, offset: 10 }] );
            const textEditsManager = this.textEditsManager;

            return { editor: editableDiv, mockGetNodeIdByNodeName,  mockCreateRange, cursorManager: this.cursorManager, 
                mockRange, mockSelection, textEditsManager, cursorManagerSpy, 
                mockIsEditOperation, mockinItialTextContent, mockSessionStorageKey,
                editorCurrentAuthorEditorStateValidatorProp: this.editorCurrentAuthorEditorStateValidatorProp,
                mockUpdateExistingEditsByAuthor, savedEditsMock, document, paragraphNode, webSocketManager
            };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

}