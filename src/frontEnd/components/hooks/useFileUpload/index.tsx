import type { IEditorBlock, IFileBlock, IFileUploadBlock, IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../../types";
import type { fileUploadProps } from "../../EditorParagraphBlockManagerComponent/helpers";
import type EditorOperationsManager from "../../../../operations/editorOperationsManager";
import { useCallback, useEffect, useRef, useState } from "react";
import { EditorFileUploadActionEnum } from "../../../../enums";
import { useAppDispatch } from "../../../store";
import { addFileUploadBlock } from "../../../store/features/editorReducerSlice";

export const useFileUpload = ( clickEventData: IMessageData, editorOperations: EditorOperationsManager ): fileUploadProps => {        
    const dispatch = useAppDispatch();

    const [ parentBlock, setParentBlock ] = useState<(IParagraphBlock | IMultipleChoiceParagraphBlock)>();
    const [ childBlock, setChildBlock ] = useState<IMultipleChoice>();
    const [ selectedFileExists, setSelectedFileExists ] = useState(false);
    const [ selectedFiles, setSelectedFiles ] = useState<File[]>([]);
    const [ uploadProgress, setUploadProgress ] = useState(0);
    const [ fileUploadError, setFileUploadError ] = useState("");
    const [ selectedInputId, setSelectedInputId ] = useState("");

    const fileInputRef = useRef<HTMLInputElement | null > ( null );

    const addNewFileBlock = useCallback((fileBlock: (IEditorBlock | IFileUploadBlock | IFileBlock)) => {
        dispatch( addFileUploadBlock({ type: EditorFileUploadActionEnum.AddFile, block: fileBlock! }));
    }, []);

    const  handleUpdatingFileSelectionInfo = useCallback(( fileExists: boolean ) => {
        setSelectedFileExists(fileExists);
    }, []);

    const uploadProgressStatus = useCallback((uploadedFiles: IFileUploadBlock[], progress: number )=>{
        if ( !uploadedFiles ) return;
        // setUploadProgress( progress );
    }, []);

    const handleSelectedInputId = useCallback(( inputId: string ) => {
        setSelectedInputId( inputId );
    }, []);

    const handleBlocks = useCallback((parentBlock: IParagraphBlock | IMultipleChoiceParagraphBlock, childBlock?: IMultipleChoice) => {
        setParentBlock( parentBlock );
        setChildBlock( childBlock );
    }, []);

    const handleSelectedFiles = useCallback((selectedFiles: FileList) => {
        try {
            if ( selectedFiles?.length === 0 ) return;
            setSelectedFiles(Array.from(selectedFiles));
            setSelectedFileExists(true);
        } catch (error:any) {
            console.log('handleSelectedFiles', error);
            setFileUploadError(error?.message);
        }

    }, []);

    useEffect(() => {

        const uploadFileProps = { 
            selectedFiles,
            parentBlock,
            childBlock,
            clickEventData,
            editorOperations,
            addNewFileBlock,
            uploadProgressStatus
        };

        const uploadFilesWithProgressStatus = async () => {
            try {
                if (selectedFiles.length === 0) return;
                await editorOperations?.fileUpload.handleFileUpload( uploadFileProps );
            } catch (error: any) {
                setFileUploadError(error?.message);
            }
        };
    
        uploadFilesWithProgressStatus();

        return () => {
          // Optional: Cleanup if the App component is unmounted (rare for App.tsx)
          // The singleton instance will persist unless the app is closed.
        };

    }, [selectedFiles]);

    const fileUploadProps = {
        selectedFileExists,
        clickEventData,
        fileInputRef,
        editorOperations,
        files:selectedFiles,
        selectedFiles,
        uploadProgress,
        fileUploadError,
        selectedInputId,
        handleBlocks,
        handleSelectedFiles,
        handleUpdatingFileSelectionInfo,
        handleSelectedInputId
    };
    
    return fileUploadProps;
};