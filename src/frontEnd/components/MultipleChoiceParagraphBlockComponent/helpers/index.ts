import type { ReactNode } from "react";
import type { IMessageData, IMultipleChoiceParagraphBlock } from "../../../../types";
import type { fileUploadProps } from "../../EditorParagraphBlockManagerComponent/helpers";
import type EditorOperationsManager from "../../../../operations/editorOperationsManager";

export interface IMultipleChoiceBlockProps {
  block: IMultipleChoiceParagraphBlock;
  index: number;
  cursorData: IMessageData;
  fileManager: fileUploadProps;
  editorOperations: EditorOperationsManager;
  children?: (childrenNodes: string[], parentId?: string, childId?: string | undefined) => ReactNode |React.ReactPortal;
};
