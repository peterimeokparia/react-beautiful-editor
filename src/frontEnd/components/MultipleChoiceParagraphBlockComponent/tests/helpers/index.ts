
import type { IMessageData, IMultipleChoiceParagraphBlock, SerializedSelectionType } from "../../../../../types";
import type { MultipleChoiceBlockProps } from "../../components/MultipleChoiceOptionBlockComponent/helpers";
import { EditorBlockTypeEnum, WsMessageEnum } from "../../../../../enums";
import { children } from "../../../../store/features/editorReducerSlice/state";
import { fileManager, fileUpload } from "../../../ParagraphBlockComponent/tests/helpers";

export const multipleChoiceParagraphBlock: IMultipleChoiceParagraphBlock = {
    id: '001',
    tag: EditorBlockTypeEnum.multipleChoiceParagraph,
    questionId: '001',
    content: 'Say something...',
    children: children,
    index: 0,
    choices: [{
        id: 'choiceId',
        tag: EditorBlockTypeEnum.multipleChoiceOption,
        content: 'choice content',
        questionId: '001',
        isChecked: false,
        isCorrect: false,
        children
    }]
};

const index = 0;
export const onChange = jest.fn();
export const handleKeyDown = jest.fn(); 
export const onMouseDown = jest.fn();
export const onMouseUp = jest.fn();
export const onDelete = jest.fn();
export const choiceOnChange = jest.fn();
export const onContentUpload = jest.fn();
export const addMultipleChoiceOption = jest.fn();
export const handleMultipleChoiceHtmlChange = jest.fn();

export const option =  {
    id: crypto.randomUUID(),
    tag: EditorBlockTypeEnum.multipleChoiceOption,
    questionId: 'questionId', 
    content: 'Write option text here!', 
    isChecked: false,
    isCorrect: false,
    children
};

export const choices = [option];

const serializedSelectionData: SerializedSelectionType = {
    startPath: [0], startOffset: 7,
    endPath: [0], endOffset: 7
};

export const clickEventData: IMessageData = {
    messageId: WsMessageEnum.MouseClickCursorMovement,
    serializedSelectionData
};

export const multipleChoiceBlockProps: MultipleChoiceBlockProps  = { 
    block: multipleChoiceParagraphBlock, 
    index, 
    clickEventData,
    choice: option,
    fileManager,
    fileUpload,
    onMouseDown,
    onMouseUp,
};