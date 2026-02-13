import type { IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock } from "../../../../../../types";
import type { fileUploadProps } from "../../../../EditorParagraphBlockManagerComponent/helpers";
import { EditorBlockTypeEnum } from "../../../../../../enums";
import { children } from "../../../../../store/features/editorReducerSlice/state";
import type EditorOperationsManager from "../../../../../../operations/editorOperationsManager";

const _newOption =  {
  id: crypto.randomUUID(),
  questionId: 'questionId', 
  content: 'Write option text here!', 
  isChecked: false,
  isCorrect: false,
  children
};

export type newOptionType = typeof _newOption;

export interface MultipleChoiceBlockProps {
  block: IMultipleChoiceParagraphBlock;
  choice: IMultipleChoice;
  index: number;
  cursorData: IMessageData,
  fileManager: fileUploadProps;
  editorOperations: EditorOperationsManager;
};

export const newOption = ( questionId: string ) => {
  return {
    id: crypto.randomUUID(),
    tag: EditorBlockTypeEnum.multipleChoiceOption,
    questionId,
    content: 'Write option text here!', 
    isChecked: false,
    isCorrect: false
  } as IMultipleChoice
};