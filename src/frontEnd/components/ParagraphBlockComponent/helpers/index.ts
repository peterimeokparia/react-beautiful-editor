import type { ReactNode } from "react";
import type { IEditorBlock, IMessageData, IMultipleChoice } from "../../../../types";
import type { fileUploadProps } from "../../EditorParagraphBlockManagerComponent/helpers";
import type EditorOperationsManager from "../../../../operations/editorOperationsManager";

export interface ParagraphBlockProps {
  block: IEditorBlock;
  index: number;
  cursorData: IMessageData;
  fileManager: fileUploadProps;
  editorOperations: EditorOperationsManager;
  childBlock?: IMultipleChoice;
  children?: (childrenNodes: string[], parentId?: string, childId?: string | undefined) => ReactNode |React.ReactPortal;
};