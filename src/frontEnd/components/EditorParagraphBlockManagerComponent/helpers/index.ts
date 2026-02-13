import type EditorOperationsManager from "../../../../operations/editorOperationsManager";
import type { BlockType, IMessageData, EditorBlockType, IParagraphBlock, IMultipleChoiceParagraphBlock, IMultipleChoice } from "../../../../types";

export type fileUploadProps = {
    cursorData: IMessageData;
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    editorOperations: EditorOperationsManager;
    files: File[];
    selectedFiles: File[];
    uploadProgress: number;
    fileUploadError: string;
    selectedFileExists: boolean;
    selectedInputId: string;
    handleBlocks: (parentBlock: IParagraphBlock | IMultipleChoiceParagraphBlock, childBlock?: IMultipleChoice) => void;
    handleSelectedFiles: (selectedFiles: FileList) => void;
    handleUpdatingFileSelectionInfo: ( fileExists: boolean ) => void;
    handleSelectedInputId: ( inputId: string ) => void;
}

export interface EditorParagraphBlockManagerProps {
  block: EditorBlockType;
  index: number;
  tag: BlockType;
  cursorData: IMessageData | undefined;
  fileManager: fileUploadProps,
  editorOperations: EditorOperationsManager
};
