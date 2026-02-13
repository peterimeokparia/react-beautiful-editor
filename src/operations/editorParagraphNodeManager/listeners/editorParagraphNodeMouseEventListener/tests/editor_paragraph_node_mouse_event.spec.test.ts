import type { IMessageData, SerializedSelectionType } from '../../../../../types';
import { MouseEventTestHelper } from '../../editorParagraphNodeKeyBoardEventListener/tests/editorParagraphNodeEventListenerTestHelper/editorParagraphNodeEventListenerTestHelper';
import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId, fireEvent } from '@testing-library/dom';
import { WsMessageEnum } from '../../../../../enums';
import EditorParagraphNodeMouseEventListener from '..';
import '@testing-library/jest-dom';


describe('Paragraph Node Mouse Events. Handle Mouse Click Events', () => {
    let editableDiv: HTMLElement;
    let paragraphMouseEventListener: EditorParagraphNodeMouseEventListener;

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


    it('test_001_handleClickEvent: Generate a click event and return all nesscessay message data', async () => {

        const {

            author,
            paragraphNode,
            paragraphNodeManager,
            cursorManager,
            mockHandleClickWithinParagraphNode,
            mockGetNodeIdByNodeName,
            mockSpyWebSocket, 
            mockBuildParagraphCollection

        } = new MouseEventTestHelper().arrange_Test_HandleClickEvent();

        paragraphNode!.focus();

        const handleClickData = jest.fn();

        paragraphMouseEventListener = new EditorParagraphNodeMouseEventListener(
            author,
            paragraphNodeManager,
            cursorManager,
            handleClickData
        );

        // paragraphMouseEventListener.handleClickEvent(); // moved from here

        const clickEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            clientX: 100, // Example clientX
            clientY: 50,  // Example clientY
            button: 0,    // Left mouse button
        });

        const mouseEvent = clickEvent as unknown as React.MouseEvent<HTMLElement>;

        paragraphMouseEventListener.handleClickEvent( mouseEvent ); //check this later

        // Dispatch the custom event
        fireEvent(paragraphNode, clickEvent);

        expect( mockHandleClickWithinParagraphNode ).toHaveBeenCalled();
        expect( mockHandleClickWithinParagraphNode ).toHaveBeenCalledTimes( 1 );
        expect( cursorManager.cursorCaret.cursorPosition?.caretOffset ).toStrictEqual( 7 );

        const serializedSelectionDataResult: SerializedSelectionType = {
            startPath: [0], startOffset: 7,
            endPath: [0], endOffset: 7
        };

        expect( mockBuildParagraphCollection ).toHaveBeenCalled();
        expect( mockGetNodeIdByNodeName ).toHaveBeenCalled();
        expect( cursorManager.cursorSelection.serializedSelectionData?.startPath ).toStrictEqual( serializedSelectionDataResult.startPath );
        expect( cursorManager.cursorSelection.serializedSelectionData?.endPath ).toStrictEqual( serializedSelectionDataResult.endPath );
        expect( cursorManager.cursorSelection.serializedSelectionData?.startOffset ).toStrictEqual( serializedSelectionDataResult.startOffset );
        expect( cursorManager.cursorSelection.serializedSelectionData?.endOffset ).toStrictEqual( serializedSelectionDataResult.endOffset );
        expect( cursorManager.cursorSelection.focusedElementId ).toStrictEqual( 'first-paragraph' );
        expect( cursorManager.cursorSelection.paragraphElementId ).toStrictEqual( 'first-paragraph' );

        const resultKeyPressedValue =  (JSON.parse( mockSpyWebSocket.mock.calls[0][0] ) as unknown as IMessageData);
        expect( resultKeyPressedValue.messageId ).toBe( WsMessageEnum.MouseClickCursorMovement );

    });


 });







