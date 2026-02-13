import { getByTestId } from '@testing-library/dom';
import DomNodeSelectionTestHelper from "../../../../../../testHelpers/domNodeSelectionTestHelper";
import EditorParagraphNodeManager from '../../../..';
import EditorCursorPositionManager from '../../../../../editorCursorPositionManager';
import * as nodeTraversal from '../../../../../../helpers/nodeTraversal';
import * as buildParagraphCollection from '../../../helpers';



export class KeyboardEventTestHelper extends DomNodeSelectionTestHelper {

    private cursorManager: EditorCursorPositionManager;
    author: string;
    editor: HTMLElement;
    
    constructor() {
        super();
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
            </div>
        `;
        this.author = `testAuthorId`;
        this.editor = document.body;
        this.cursorManager = new EditorCursorPositionManager();
    }

    arrange_Test_HandleKeyBoardKeyEvent() {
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
                const mockSelection = this.handleMockSelection(mockRange, 'some text', paragraphNode, paragraphNode );
                const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
                
                const paragraphNodeManager = new EditorParagraphNodeManager(
                    this.cursorManager,
                );

                const { webSocketManager, simpleMockWebSocket, MockWebSocket } = this.handleWebsocketMock();

                Object.defineProperty(global, 'WebSocket', {
                    value: simpleMockWebSocket,
                    writable: true, // Allow reassigning values to this property if needed
                });

                const mockRemoveParagraphNode = jest.spyOn(paragraphNodeManager, 'removeParagraphNode').mockImplementation(() => true)
                const mockGenerateParagraphNode = jest.spyOn(paragraphNodeManager, 'generateParagraphNode').mockImplementation(() => true);
                const mockSpyWebSocketConnect = jest.spyOn(webSocketManager, 'send').mockImplementation(() => simpleMockWebSocket);
                const mockSpyWebSocket = jest.spyOn(webSocketManager, 'send');
                const cursorManagerSpy = jest.spyOn(this.cursorManager!.cursorCaret, 'cursorPosition', 'get').mockReturnValue({ node: paragraphNode, caretOffset: 5 });

                return { editor: editableDiv, cursorManager: this.cursorManager, paragraphNode, mockRange, mockCreateRange, mockSelection,
                    cursorManagerSpy,  paragraphNodeManager, webSocketManager, mockWebSockets: MockWebSocket, mockSpyWebSocket, mockSpyWebSocketConnect,
                    mockGenerateParagraphNode, mockRemoveParagraphNode
                };
                
         } catch (error) {
            console.log('error', error);
            throw error;
        }

    }

}


export class MouseEventTestHelper extends DomNodeSelectionTestHelper {

    private cursorManager: EditorCursorPositionManager;
    author: string;
    editor: HTMLElement;
    
    constructor() {
        super();
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
            </div>
        `;
        this.author = `testAuthorId`;
        this.editor = document.body;
        this.cursorManager = new EditorCursorPositionManager();
    }


    arrange_Test_HandleClickEvent() {
         try {
                document.body.innerHTML = `
                    <div data-testid="editable-div" id="test-div" contenteditable="true">
                        <p id='first-paragraph' data-testid="first-paragraph-testId">This is the initial text!</p>
                    </div>
                `;
            
                const editableDiv = getByTestId(document.body, 'editable-div');
                const paragraphNode = document.getElementById('first-paragraph')!;
                const range = document.createRange();
                range.setStart(paragraphNode?.firstChild!, 7);
                range.setEnd(paragraphNode?.firstChild!, 7);
                range.collapse();
                const mockRange = jest.spyOn(document, 'createRange').mockReturnValue(range);

                const selection = document.getSelection();
                selection?.removeAllRanges();
                selection?.addRange( range );
                const mockSelection = jest.spyOn(document, 'getSelection').mockReturnValue(selection);

                const paragraphNodeManager = new EditorParagraphNodeManager(
                    this.cursorManager,
                );

                const { webSocketManager, simpleMockWebSocket, MockWebSocket } = this.handleWebsocketMock();

                Object.defineProperty(global, 'WebSocket', {
                    value: simpleMockWebSocket,
                    writable: true, // Allow reassigning values to this property if needed
                });

                const mockHandleClickWithinParagraphNode = jest.spyOn(paragraphNodeManager, 'handleClickWithinParagraph').mockImplementation(() => true)
                const mockSpyWebSocketConnect = jest.spyOn(webSocketManager, 'send').mockImplementation(() => simpleMockWebSocket);
                const mockSpyWebSocket = jest.spyOn(webSocketManager, 'send');
                const mockGetNodeIdByNodeName = jest.spyOn(nodeTraversal, 'getNodeIdByNodeName');
                const mockBuildParagraphCollection = jest.spyOn(buildParagraphCollection, 'buildParagraphCollection');

                return { editor: editableDiv, cursorManager: this.cursorManager, paragraphNode, mockGetNodeIdByNodeName,
                    paragraphNodeManager, webSocketManager, mockWebSockets: MockWebSocket, mockSpyWebSocket, mockSpyWebSocketConnect,
                    mockRange, mockSelection, mockHandleClickWithinParagraphNode, author: this.author, mockBuildParagraphCollection
                };
                
         } catch (error) {
            console.log('error', error);
            throw error;
        }

    }

    arrange_Test_BuildParagraphCollection_Single_Paragraph_Selection() {
         try {
               
                document.body.innerHTML = `
                    <div data-testid="editable-div" id="test-div" contenteditable="true">
                        <p id='first-paragraph' data-testid="first-paragraph-testId">first</p>
                        <p id='second-paragraph' data-testid="second-paragraph-testId">second</p>
                        <p id='third-paragraph' data-testid="third-paragraph-testId">third</p>
                        <p id='fouth-paragraph' data-testid="fouth-paragraph-testId">fouth</p>
                    </div>
                `;
            
                let editableDiv = getByTestId(document.body, 'editable-div');
        
                const range = document.createRange();
                const firstParagraph = document.getElementById('first-paragraph');
            
                const selection = document.getSelection();
                range.setStart(firstParagraph?.firstChild!, 0);
                range.setEnd(firstParagraph!.lastChild!, firstParagraph?.textContent?.length!);
        
                selection?.removeAllRanges();
                selection?.addRange( range );

                return { 

                    editor: editableDiv, selection, range
                };
                
         } catch (error) {
            console.log('error', error);
            throw error;
        }

    }


    arrange_Test_BuildParagraphCollection_Multi_Paragraph_Selection() {
         try {

                document.body.innerHTML = `
                    <div data-testid="editable-div" id="test-div" contenteditable="true">
                        <p id='first-paragraph' data-testid="first-paragraph-testId">first</p>
                        <p id='second-paragraph' data-testid="second-paragraph-testId">second</p>
                        <p id='third-paragraph' data-testid="third-paragraph-testId">third</p>
                        <p id='fouth-paragraph' data-testid="fouth-paragraph-testId">fouth</p>
                    </div>
                `;

                let editableDiv = getByTestId(document.body, 'editable-div');

                const range = document.createRange();
                const firstParagraph = document.getElementById('first-paragraph');
                const fourthParagraph = document.getElementById('fouth-paragraph');

                const selection = document.getSelection();
                range.setStart(firstParagraph?.firstChild!, 0);
                range.setEnd(fourthParagraph!.lastChild!, fourthParagraph?.textContent?.length!);

                selection?.removeAllRanges();
                selection?.addRange( range );
               
                return { 

                    editor: editableDiv, selection, range
                };
                
         } catch (error) {
            console.log('error', error);
            throw error;
        }

    }


}