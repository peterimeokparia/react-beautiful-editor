import type { IMessageData, SerializedSelectionType } from "../../../../../../types";
import type { FileUploadTestComponentProps } from "./component/fileUploadComponent";
import type { UploadedFiles } from "../../helpers";
import { paragraphBlockProps } from "../../../../ParagraphBlockComponent/tests/helpers";
import { WsMessageEnum } from "../../../../../../enums";
import DomNodeSelectionTestHelper from "../../../../../../testHelpers/domNodeSelectionTestHelper";
import Media from "../../../media";
import EditorOperationsManager from "../../../../../../operations/editorOperationsManager";
import FileUpload from "../..";


export class FileUploadTestHelper extends DomNodeSelectionTestHelper {
    constructor() { super() } 

    async arrange_Handle_File_Upload() {
        try {
            
            const fileHelper = this.getFileUploadData();

            const mockHandleFileUpload = jest.spyOn(fileHelper.fileUpload,  'handleFileSelection');

            const selectedFiles: File[] = [];
            const uploadedFiles: UploadedFiles[] = [];
            const uploadProgressStatus = (uploadedFiles: UploadedFiles[], progress: number) => { console.log('progress', uploadedFiles, progress) };
        
            const fileUploadProps: FileUploadTestComponentProps = {
                selectedFiles,
                uploadedFiles,
                uploadProgressStatus,
                handleFileSelection: fileHelper?.fileUpload.handleFileSelection,
                handleFileUpload: fileHelper?.fileUpload.handleFileUpload,
                parentBlock: fileHelper?.parentBlock,
                childBlock: fileHelper?.childBlock
            };
             
            return {
                ...fileHelper,
                fileUploadProps,
                mockHandleFileUpload
            };
        } catch (error) {
            console.log('arrange_Handles_Single_Media_File_Upload', error);
            throw error;
        }
    }

    async arrange_Handles_Single_Media_File_Upload() {  // in progress
        try {
        } catch (error) {
            console.log('arrange_Handles_Single_Media_File_Upload', error);
            throw error;
        }
    }


    async arrange_Multiple_File_Upload() {  // in progress
        try {
        } catch (error) {
            console.log('arrange_Multiple_File_Upload', error);
            throw error;
        }
    }


    async arrange_Insert_Node_At_Click_Location() {  // in progress
        try {
        } catch (error) {
            console.log('arrange_Insert_Node_At_Click_Location', error);
            throw error;
        }
    }


    async arrange_Negotiate_Mime_Type() {
        try {
            // Define the mock class for FileReader
  
            return {
            
            };
        } catch (error) {
            console.log('arrange_Negotiate_Mime_Type', error);
            throw error;
        }
    }


    async arrange_insert_video_block_on_file_upload() {
        try {

        } catch (error) {
            console.log('arrange_insert_content_on_file_upload', error);
            throw error;
        }
    }

    private getFileUploadData() {
        try {
            const mockFileReader = jest.fn();
            const mockReadAsDataURL = jest.fn();
            const mockAddEventListener = jest.fn();
            const mockRemoveEventListener = jest.fn();
            let onloadCallback: (((event: Event) => void) | null) = jest.fn();

            const parentBlock = paragraphBlockProps.block;
            const childBlock = paragraphBlockProps.block;
            const media = new Media();
            const fileId = 'file01';
            const alt = 'alt';
            const caption = 'caption';
            const author = '001';
            const handleSelectionData = jest.fn();
            const handleClickData = jest.fn();

            const imageFile = this.createMockFile('testNewImage', 124, 'image/jpeg');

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
                author: '001',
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

            const fileUpload = new FileUpload(
                parentBlock,
                parentBlock
            );

            return {
                onloadCallback,
                parentBlock,
                childBlock,
                fileId,
                alt,
                caption,
                author,
                media,
                editorOperations,
                imageFile,
                clickNodesEventMessageData,
                fileUpload,
                mockFileReader,
                mockReadAsDataURL,
                mockAddEventListener,
                mockRemoveEventListener,
                handleSelectionData,
                handleClickData,
            };
        } catch (error) {
            console.log('error', error);
            throw Error;
        }
    }
}