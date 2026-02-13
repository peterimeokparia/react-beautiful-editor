import { useCallback, useEffect, useRef, useState } from "react";
import type { ToolBarComponentProps } from "../ToolBarComponent";
import UploadFileIcon from '@mui/icons-material/UploadFile';

const FileInputComponent: React.FC<ToolBarComponentProps> = ( {...props} ) => {
    const [ selectedInputId, setSelectedInputId ] = useState("");
    const [ fileUploadError, setFileUploadError ] = useState("");

    const fileInputRef = useRef<HTMLInputElement | null > ( null );

    const { inputId, fileManager, editorOperations } = props;

    const handleSelectedFiles = useCallback(( selectedInputFiles: FileList ) => {
        try {
            if ( !selectedInputFiles ) throw Error('No files were selected!');
            fileManager?.handleSelectedFiles(selectedInputFiles);
        } catch (error:any) {
            console.log('handleSelectedFiles', error);
            setFileUploadError(error?.message);
            throw error;
        }
    }, []);

    const handleSelectedInputId = useCallback((inputId: string) => {
        setSelectedInputId( inputId );
        fileManager.handleSelectedInputId( inputId );
    }, []);

    useEffect(() => {
        if (fileInputRef?.current?.value) 
        fileInputRef!.current!.value = "";
    });

    return <>
            { selectedInputId === inputId && fileUploadError && <h3>{fileUploadError}</h3> }
            <>
            <label 
                htmlFor={inputId}
                style={{marginRight: '10px', marginLeft: '10px', width: 1, height: 1}}
            >  
                <input
                    data-testid={inputId}
                    id={inputId}
                    ref={fileInputRef}
                    multiple
                    type="file"
                    accept="image/*, video/*"
                    style={{ display: 'none' }}
                    onChange={e => handleSelectedFiles(e?.target!.files!)}
                />
                <UploadFileIcon className="input-label" onClick={() => handleSelectedInputId(inputId)}/>     
            </label>
            </>
        </> 
}

export default FileInputComponent;



