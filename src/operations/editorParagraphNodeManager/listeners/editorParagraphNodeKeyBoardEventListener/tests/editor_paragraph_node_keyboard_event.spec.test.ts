import type { IMessageData } from '../../../../../types';
import { KeyboardEventTestHelper } from './editorParagraphNodeEventListenerTestHelper/editorParagraphNodeEventListenerTestHelper';
import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId,  fireEvent } from '@testing-library/dom';
import { WsMessageEnum } from '../../../../../enums';
import EditorParagraphNodeKeyBoardEventListener from '..';
import '@testing-library/jest-dom';



describe('Paragraph Node Keyboard Events. Handle Keyboard Events', () => {
    let editableDiv: HTMLElement;
    let paragraphKeyboardEventListener: EditorParagraphNodeKeyBoardEventListener;

    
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


    it('test_001_handleKeyDownKeyBoardEvent: Add a new paragraph node on enter key entry.', async () => { 

        const {
            editor,
            paragraphNodeManager, 
            cursorManager,
            webSocketManager,
            mockSpyWebSocket,
            mockGenerateParagraphNode
        } = new KeyboardEventTestHelper()
            .arrange_Test_HandleKeyBoardKeyEvent();

        paragraphKeyboardEventListener = new EditorParagraphNodeKeyBoardEventListener(
            'testAuthorId',
            editor,
            paragraphNodeManager,
            cursorManager,
            webSocketManager
        );

        paragraphKeyboardEventListener.addNewParagraphNode();

        editor.focus();

        fireEvent.keyDown(editor, { key: 'Enter', code: 'Enter', charCode: 13 });

        const messageId =  (JSON.parse( mockSpyWebSocket.mock.calls[1][0] ) as unknown as IMessageData).messageId;
        
        expect(mockGenerateParagraphNode).toHaveBeenCalled();
        expect(mockGenerateParagraphNode).toHaveBeenCalledTimes(1);
        expect(messageId).toStrictEqual(WsMessageEnum.AddParagraphNode);
        expect(cursorManager!.cursorCaret?.cursorPosition!.caretOffset!).toStrictEqual(5);

    });


    it('test_002_handleKeyDownKeyBoardEvent: Remove a paragraph node on backspace and repeat keypress.', async () => { 

        const {
            editor,
            paragraphNodeManager, 
            cursorManager,
            webSocketManager,
            mockSpyWebSocket,
            mockRemoveParagraphNode
        } = new KeyboardEventTestHelper()
            .arrange_Test_HandleKeyBoardKeyEvent();

        paragraphKeyboardEventListener = new EditorParagraphNodeKeyBoardEventListener(
            'testAuthorId',
            editor,
            paragraphNodeManager,
            cursorManager,
            webSocketManager
        );

        paragraphKeyboardEventListener.removeParagraphNode();

        editor.focus();

        fireEvent.keyDown(editor, { key: 'Backspace', code: 'Backspace', charCode: 8, repeat: true });

        const message =  (JSON.parse( mockSpyWebSocket.mock.calls[0][0] ) as unknown as IMessageData);
    
        expect(mockRemoveParagraphNode).toHaveBeenCalled();
        expect(mockRemoveParagraphNode).toHaveBeenCalledTimes(1);
        expect(message.messageId).toStrictEqual(WsMessageEnum.RemoveParagraphNode);
        expect(cursorManager!.cursorCaret?.cursorPosition!.caretOffset!).toStrictEqual(5);

    });



    it('test_003_handleKeyUpKeyBoardEvent: Add a new paragraph node on enter key up.', async () => { 

        const {
            editor,
            paragraphNodeManager, 
            cursorManager,
            webSocketManager,
            mockSpyWebSocket,
            mockGenerateParagraphNode
        } = new KeyboardEventTestHelper()
            .arrange_Test_HandleKeyBoardKeyEvent();

        paragraphKeyboardEventListener = new EditorParagraphNodeKeyBoardEventListener(
            'testAuthorId',
            editor,
            paragraphNodeManager,
            cursorManager,
            webSocketManager
        );

        paragraphKeyboardEventListener.addNewParagraphNode();

        editor.focus();

        fireEvent.keyUp(editor, { key: 'Enter', code: 'Enter', charCode: 13 });

        const messageId =  (JSON.parse( mockSpyWebSocket.mock.calls[1][0] ) as unknown as IMessageData).messageId;
        
        expect(mockGenerateParagraphNode).toHaveBeenCalled();
        expect(mockGenerateParagraphNode).toHaveBeenCalledTimes(1);
        expect(messageId).toStrictEqual(WsMessageEnum.AddParagraphNode);
        expect(cursorManager!.cursorCaret?.cursorPosition!.caretOffset!).toStrictEqual(5);

    });


    it('test_004_handleKeyUpKeyBoardEvent: Remove a paragraph node on backspace keyup.', async () => { 

        const {
            editor,
            paragraphNodeManager, 
            cursorManager,
            webSocketManager,
            mockSpyWebSocket,
            mockRemoveParagraphNode
        } = new KeyboardEventTestHelper()
            .arrange_Test_HandleKeyBoardKeyEvent();

        paragraphKeyboardEventListener = new EditorParagraphNodeKeyBoardEventListener(
            'testAuthorId',
            editor,
            paragraphNodeManager,
            cursorManager,
            webSocketManager
        );

        paragraphKeyboardEventListener.removeParagraphNode();

        editor.focus();

        fireEvent.keyUp(editor, { key: 'Backspace', code: 'Backspace', charCode: 8, repeat: true });

        const message =  (JSON.parse( mockSpyWebSocket.mock.calls[0][0] ) as unknown as IMessageData);
    
        expect(mockRemoveParagraphNode).toHaveBeenCalled();
        expect(mockRemoveParagraphNode).toHaveBeenCalledTimes(1);
        expect(message.messageId).toStrictEqual(WsMessageEnum.RemoveParagraphNode);
        expect(cursorManager!.cursorCaret?.cursorPosition!.caretOffset!).toStrictEqual(5);

    });

 });







