import type FileUpload from "..";
import type EditorOperationsManager from "../../../../../operations/editorOperationsManager";
import type { IEditorBlock, IFileBlock, IFileUploadBlock, IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../../../types";

export type handleUploadedFiles = { 
  parentBlock: ( IParagraphBlock | IMultipleChoiceParagraphBlock | undefined);
  childBlock: (IParagraphBlock | IMultipleChoiceParagraphBlock | IMultipleChoice | undefined);
  uploadedFileCollection: IFileUploadBlock[]; 
};

export type handleFileUploadProps = {
  parentBlock: (IParagraphBlock | IMultipleChoiceParagraphBlock | undefined),
  selectedFiles: File[], 
  editorOperations: EditorOperationsManager,
  addNewFileBlock: (fileBlock: IFileUploadBlock | IEditorBlock | IFileBlock) => void,
  uploadProgressStatus: (uploadedFiles: IFileUploadBlock[], progress: number, file: FileUpload ) => void,
  childBlock?: (IMultipleChoice | undefined),
  clickEventData?: IMessageData,
};

