import { getByTestId } from '@testing-library/dom';
import EditorSelectionNodeDecoratorManager from '../../..';
import DomNodeSelectionTestHelper from '../../../../../testHelpers/domNodeSelectionTestHelper';
import EditorCursorPositionManager from '../../../../editorCursorPositionManager';
import EditorParagraphNodeManager from '../../../../editorParagraphNodeManager';
import EditorSelectionNodeDecoratorEventListener from '../..';
import type { ISelectionData } from '../../../../../types';
import React from 'react';


export class SelectionEventTestHelper extends DomNodeSelectionTestHelper {

    private cursorManager: EditorCursorPositionManager;
    author: string;
    editor: HTMLElement;
    selectionNodeManager: EditorSelectionNodeDecoratorManager;
    paragraphNodeManager: EditorParagraphNodeManager;
    
    constructor() {
        super();
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
            </div>
        `;
        this.author = `testAuthorId`;
        this.editor = document.body;
        this.cursorManager = new EditorCursorPositionManager();
        this.selectionNodeManager = new EditorSelectionNodeDecoratorManager( this.cursorManager );
        this.paragraphNodeManager = new EditorParagraphNodeManager( this.cursorManager );
    }

    arrange_Test_HandleSelectionEvent() {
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


    arrange_Test_Single_Paragraph_Selection() {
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
                range.setEnd(firstParagraph!.firstChild!, 5);
        
                selection?.removeAllRanges();
                selection?.addRange( range );

                const { webSocketManager, simpleMockWebSocket } = this.handleWebsocketMock();

                Object.defineProperty(global, 'WebSocket', {
                    value: simpleMockWebSocket,
                    writable: true, // Allow reassigning values to this property if needed
                });

                const cursorManager = new EditorCursorPositionManager();
                const nodeManager = new EditorSelectionNodeDecoratorManager( cursorManager );
                const paragraphNodeManager = new EditorParagraphNodeManager( cursorManager );
                const author = this.author;

                const mockHandleSingleParagraphNodeSelection = jest.spyOn(EditorSelectionNodeDecoratorEventListener.prototype, 'handleSingleParagraphNodeSelection' as any);
                const mockNodeManagerhandleClassListOnDecoratedNodes = jest.spyOn(nodeManager, 'handleClassListOnDecoratedNodesWithinParagraph').mockReturnValue( true );

                const handleSettingSelectionData = jest.fn(); // needs selection data mock object

                let selectStart = this.handleSelectStart();
                let mouseUp = this.handleMouseUp();

                return { 

                    editor: editableDiv, selection, range, cursorManager, nodeManager,
                    paragraphNodeManager, author, webSocketManager, mockHandleSingleParagraphNodeSelection,
                    selectStart, mouseUp, firstParagraph, mockNodeManagerhandleClassListOnDecoratedNodes,
                    handleSettingSelectionData
                };
                
         } catch (error) {
            console.log('error', error);
            throw error;
        }

    }


    arrange_Test_MuildParagraphCollection_Multi_Paragraph_Selection() {
         try {

                document.body.innerHTML = `
                    <div data-testid="editable-div" id="test-div" contenteditable="true">
                        <p id='first-paragraph' data-testid="first-paragraph-testId">first</p>
                        <p id='second-paragraph' data-testid="second-paragraph-testId">second</p>
                        <p id='third-paragraph' data-testid="third-paragraph-testId">third</p>
                    </div>
                `;


                 // <p id='fourth-paragraph' data-testid="fouth-paragraph-testId">fourth</p>

                let editableDiv = getByTestId(document.body, 'editable-div');

                const range = document.createRange();
                const firstParagraph = document.getElementById('first-paragraph');
                const secondParagraph = document.getElementById('second-paragraph');
                const thirdParagraph = document.getElementById('third-paragraph');
                // const fourthParagraph = document.getElementById('fourth-paragraph');

                const selection = document.getSelection();
                range.setStart(firstParagraph?.firstChild!, 0);
                range.setEnd(thirdParagraph!.firstChild!, thirdParagraph?.textContent?.length!);

                selection?.removeAllRanges();
                selection?.addRange( range );

                const { webSocketManager, simpleMockWebSocket } = this.handleWebsocketMock();

                Object.defineProperty(global, 'WebSocket', {
                    value: simpleMockWebSocket,
                    writable: true, // Allow reassigning values to this property if needed
                });

                const cursorManager = new EditorCursorPositionManager();
                const nodeManager = new EditorSelectionNodeDecoratorManager( cursorManager );
                const paragraphNodeManager = new EditorParagraphNodeManager( cursorManager );
                const author = this.author;

                const mockHandleMultiParagraphNodeSelection = jest.spyOn(EditorSelectionNodeDecoratorEventListener.prototype, 'handleMultiParagraphNodeSelection' as any);
                const mockNodeManagerhandleClassListOnDecoratedNodes = jest.spyOn(nodeManager, 'handleClassListOnDecoratedNodesWithinParagraph').mockReturnValue( true );
                
                const handleSettingSelectionData = jest.fn(); // needs selection data mock object

                let selectStart = this.handleSelectStart();
                let mouseUp = this.handleMouseUp();

                return { 

                    editor: editableDiv, selection, range, cursorManager, nodeManager,
                    paragraphNodeManager, author, webSocketManager, mockHandleMultiParagraphNodeSelection,
                    selectStart, mouseUp, mockNodeManagerhandleClassListOnDecoratedNodes, firstParagraph,
                    secondParagraph, thirdParagraph, handleSettingSelectionData
                };
                      
         } catch (error) {
            console.log('error', error);
            throw error;
        }

    }

}




    


