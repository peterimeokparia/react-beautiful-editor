import type EditorCursorPositionManager from "../../../..";
import DomNodeSelectionTestHelper from "../../../../../../testHelpers/domNodeSelectionTestHelper";


export default class CursorManagerTestHelper extends DomNodeSelectionTestHelper {
 
    construction() {}

    arrange_Test_001_Should_Restore_Cursor_Position() {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const nodeToInsert = document.createElement('span');
            (nodeToInsert as unknown as HTMLElement).id = 'cursor';
            nodeToInsert.textContent = '\u200B';
            const mockRange = this.handleMockRange(currentParagraph!, 0, currentParagraph!, 0, nodeToInsert);
            const mockSelection = this.handleMockSelection(mockRange);
            const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
           
            return { mockCreateRange, currentParagraph, mockRange, mockSelection };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    
    arrange_Test_002_Insert_Node_Into_The_Contenteditable_Div() {
        try {
            const { mockCreateRange, currentParagraph, mockRange, mockSelection } = this.arrange_Test_001_Should_Restore_Cursor_Position();
            const getMockSelection = jest.spyOn(window, 'getSelection').mockReturnValue(mockSelection);
        
           return { getMockSelection, currentParagraph, mockSelection, mockCreateRange, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 


    arrange_Test_003_Should_Store_Cursor_Position( cursorPositionManager: EditorCursorPositionManager ) {
        try {
            const { mockSelection } = this.arrange_Test_001_Should_Restore_Cursor_Position();
            let getMockSelection = jest.spyOn(window, 'getSelection').mockReturnValue(mockSelection);
            let getCursorSelectionSpy = jest.spyOn(cursorPositionManager!.cursorSelection, 'getCursorSelection');
            let getCursorSelectionRangeSpy = jest.spyOn(cursorPositionManager!.cursorSelection, 'getCursorSelectionRange');
            let storeCursorPositionSpy = jest.spyOn(cursorPositionManager!.cursorCaret, 'storeCursorPosition');
            const currentParagraph = document.getElementById('first-paragraph');
            return { currentParagraph, getMockSelection, getCursorSelectionSpy, getCursorSelectionRangeSpy, storeCursorPositionSpy };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 


    arrange_Test_004_Should_Restore_CaretPosition( cursorPositionManager: EditorCursorPositionManager ) {
        try {
            const caretPosition = { node: document.createTextNode(`this is a test`), caretOffset: 5 };
            const currentParagraph = document.getElementById('first-paragraph')!;
            currentParagraph.insertAdjacentText("afterbegin", caretPosition!.node!.textContent!);
            const cursorManagerCursorPositionSetSpy = jest.spyOn(cursorPositionManager!.cursorCaret, 'cursorPosition', 'set');
            const cursorManagerCursorPositionGetSpy = jest.spyOn(cursorPositionManager!.cursorCaret, 'cursorPosition', 'get').mockReturnValue({ node: caretPosition!.node!, caretOffset: caretPosition?.caretOffset });
            return { caretPosition, currentParagraph, cursorManagerCursorPositionSetSpy, cursorManagerCursorPositionGetSpy };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 


    arrange_Test_005_Should_Save_CaretPosition_Offset() {
        try {
            const text = `this is a test`;
            const textNode = document.createTextNode(text);
            const currentParagraph = document.getElementById('first-paragraph')!;
            const spanNode = document.createElement('span');
            spanNode.id = 'cursor';
            spanNode.insertAdjacentText('afterbegin', `${textNode.textContent}`);
            currentParagraph.insertAdjacentElement('afterbegin', spanNode);
            const editorDiv = document.createElement('div');
            editorDiv.appendChild(currentParagraph);

            let insertNodeNode: Node = document.createElement('span'); 
            (insertNodeNode as unknown as HTMLElement).id = 'cursor';
            insertNodeNode.textContent = `${text}\u200B`;
            
            let insertNode: (node: Node) => void =  jest.fn().mockReturnValue(insertNodeNode);

            let mockRange = this!.handleMockRange(currentParagraph, 0, currentParagraph, currentParagraph?.textContent?.length) as unknown as Range;
            if ( mockRange ) { 
                
                mockRange = {...mockRange, insertNode  };
                this!.handleMockSelection( mockRange);
            }

            const getElementByIdSpy = jest.spyOn(global.document, 'getElementById');
            const mockElement = document.createElement('div');
            mockElement.innerHTML = editorDiv!.innerHTML!;
            getElementByIdSpy.mockReturnValue(mockElement);

            return { currentParagraph, textNode, spanNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 
} 