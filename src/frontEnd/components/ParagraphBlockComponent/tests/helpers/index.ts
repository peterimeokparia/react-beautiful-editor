import type { IEditorBlock } from "../../../../../types";
import type { ParagraphBlockProps } from "../../helpers";
import type { fileUploadProps } from "../../../EditorParagraphBlockManagerComponent/helpers";
import { children } from "../../../../store/features/editorReducerSlice/state";
import { clickEventData } from "../../../MultipleChoiceParagraphBlockComponent/tests/helpers";
import FileUpload from "../../../helpers/fileUpload";

export const block: IEditorBlock = {
    id: '001',
    tag: 'p',
    questionId: '001',
    content: 'Say something...',
    index: 0, 
    children
};

export const fileUpload = new FileUpload();
const tempInput = document.createElement('input') as unknown as React.RefObject<HTMLInputElement | null>;
export const fileInputRef: React.RefObject<HTMLInputElement | null> = tempInput; 
export const fileManager: fileUploadProps = {
    clickEventData,
    fileInputRef, // check later <<<<
    fileUpload,
    files: [],
    selectedFiles: [],
    uploadProgress: 0,
    fileUploadError: "",
    selectedFileExists: false,
    selectedInputId: 'paragraph', // change
    handleSelectedFiles: (selectedFiles: File[]) => { console.log('handleSelectedFilesProps', selectedFiles)},
    handleUpdatingFileSelectionInfo: ( fileExists: boolean ) => {console.log(fileExists)},
    handleSelectedInputId:( inputId: string) => { console.log(inputId) }
};


const index = 0;
export const onChange = jest.fn();
export const onDelete = jest.fn();
export const handleKeyDown = jest.fn(); 
export const onMouseDown = jest.fn();
export const onMouseUp = jest.fn();
export const onContentUpload = jest.fn();

export const paragraphBlockProps: ParagraphBlockProps = {
    block, 
    index,
    clickEventData,
    fileManager,
    onMouseDown,
    onMouseUp
};