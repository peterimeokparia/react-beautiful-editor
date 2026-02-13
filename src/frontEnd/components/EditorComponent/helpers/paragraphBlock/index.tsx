import type { BlockType, IEditorBlock, IParagraphBlock, IMultipleChoiceParagraphBlock, EditorBlockState, IMessageData } from "../../../../../types";
import type EditorOperationsManager from "../../../../../operations/editorOperationsManager";
import { EditorBlockTypeEnum } from "../../../../../enums";
import { children } from "../../../../store/features/editorReducerSlice/state";

export interface IEditorComponentProps {
  author: string | undefined;
  editorOperations: EditorOperationsManager;
  cursorData: IMessageData | undefined,
  selectionData: IMessageData | undefined,
};


export const initializeParagraphBlocks = (tag: BlockType): IEditorBlock => {
    let newId = crypto.randomUUID(), newBlock: IEditorBlock;
    if (tag === EditorBlockTypeEnum.paragraph) {
      return newBlock = {
        id: newId,
        tag: 'p',
        content: 'New paragraph content',
        children,
      } as IParagraphBlock;
    } else {
      return newBlock = {
        id: newId,
        questionId: newId,
        tag: 'multipleChoiceParagraph',
        question: 'Enter your question here.',
        children,
        choices: [],
      } as IMultipleChoiceParagraphBlock;
    } 
}

export const initialBlocks: EditorBlockState = {
  editorBlock: { id: 'autoBlocks', content: 'Start writing here...', tag: 'p', children },
  editorBlocks: [ { id: 'autoBlocks', content: 'Start writing here...', tag: 'p', children } ],
  onError: null,
  onLoading: false
};