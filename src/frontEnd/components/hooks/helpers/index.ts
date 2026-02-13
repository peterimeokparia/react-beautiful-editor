import type { IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../../types";
import type FileUpload from "../../helpers/fileUpload";

export type useFileUploadReturnProps = {
    fileInputRef: React.RefObject<HTMLInputElement | null>;
    fileUpload: FileUpload;
    clickEventData: IMessageData;
    files: File[];
    selectedFiles: File[];       
    handleSelectedFiles: (
        selectedFiles: File[],
        parentBlock: (IParagraphBlock | IMultipleChoiceParagraphBlock | undefined), 
        childBlock: (IMultipleChoice | undefined)
    ) => void;
    uploadProgress?: number;
};