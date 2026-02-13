import type { IMessageData, SerializedSelectionType } from "../../../../../../types";
import { block } from "../../../../ParagraphBlockComponent/tests/helpers";
import { WsMessageEnum } from "../../../../../../enums";
import { getByTestId } from '@testing-library/dom';
import EditorOperationsManager from "../../../../../../operations/editorOperationsManager";
import DomNodeSelectionTestHelper from "../../../../../../testHelpers/domNodeSelectionTestHelper";
import Media from "../..";

export default class MediaTestHelper extends DomNodeSelectionTestHelper {
    constructor() { super(); }

    arrange_Generate_An_ImageBlock() {
        const parentBlock = block;
        const childBlock = block;
        const imageFile = this.createMockFile('testImage', 1246, 'image/jpeg');
        const source = 'image-source';
        const caption = 'caption';
        const alt = 'alt';

        return {
            parentBlock,
            childBlock,
            imageFile,
            source,
            caption,
            alt
        };
    }

    arrange_Generate_Position_OnChange() {
        const parentBlock = block;
        const childBlock = block;
        const imageFile = this.createMockFile('testImage', 1246, 'image/jpeg');
        const source = 'image-source';
        const caption = 'caption';
        const alt = 'alt';
        const media = new Media()

        const positionOnChange = jest.spyOn(media,  'handleMediaPositionChange' )

        return {
            parentBlock,
            childBlock,
            imageFile,
            source,
            caption,
            alt,
            positionOnChange,
            media
        };
    }

    arrange_Insert_Media_File_At_Cursor_Position() {

        const parentBlock = block;

        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p id=${parentBlock?.id} data-testid="first-paragraph-testId">This is the initial text!</p>
            </div>
        `;
                    
        const editableDiv = getByTestId(document.body, 'editable-div');
        const paragraphNode = document.getElementById(parentBlock?.id!)!;
        const range = document.createRange();
        range.setStart(paragraphNode?.firstChild!, 5);
        range.setEnd(paragraphNode?.firstChild!, 5);
        range.collapse();
        const mockRange = jest.spyOn(document, 'createRange').mockReturnValue(range);

        const selection = document.getSelection();
        selection?.removeAllRanges();
        selection?.addRange( range );
        const mockSelection = jest.spyOn(document, 'getSelection').mockReturnValue(selection);

        const author = '0001';

        const setImessageData: IMessageData[] = [];

        const handleSelectionData = ( selection: IMessageData ) => {
            console.log(selection);
            if ( selection ) {
                setImessageData.splice(0, 0, selection)
            }
        };

        const handleClickData = ( clickData: IMessageData ) => {
            console.log(clickData);
            if ( clickData ) {
                setImessageData.splice(0, 0, clickData)
            }
        };;

        const editorOperations = new EditorOperationsManager(
            author,
            handleSelectionData,
            handleClickData
        );

        const serializedSelectionData: SerializedSelectionType = {
            startPath: [0], startOffset: 5,
            endPath: [0], endOffset: 5
        };

        const clickNodesEventMessageData: IMessageData = { 
            messageId: WsMessageEnum.MouseClickCursorMovement,
            author,
            startOffset: 5,
            endOffset: 5,
            paragraphNodeId: parentBlock?.id,
            focusedNodeId: parentBlock?.id,
            paragraphCollection: [ parentBlock?.id ],
            serializedSelectionData,
            cursorManagerCursorPositionNode: null,
            cursorManagerCursorPositionCaretOffset: 5,
            cursorManager: editorOperations?.cursorPositionManager
        };

        const media = new Media();

        return {
            setImessageData,
            editorOperations,
            parentBlock,
            clickNodesEventMessageData,
            cursorManager: editorOperations?.cursorPositionManager,
            media,
            editableDiv, 
            paragraphNode,
            mockRange,
            mockSelection
        }
    }
}