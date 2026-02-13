
import type { IParagraphBlock, IMultipleChoiceParagraphBlock, IMultipleChoice, IFileUploadBlock } from "../../../../../../../../types";
import type { handleFileUploadProps } from "../../../../helpers";

export type FileUploadTestComponentProps = {
    selectedFiles: File[];
    uploadedFiles: IFileUploadBlock[],
    uploadProgressStatus: (uploadedFiles: IFileUploadBlock[], progress: number) => void
    handleFileSelection: (event: React.ChangeEvent<HTMLInputElement>, fileCollection: File[]) => void;
    handleFileUpload: (props: handleFileUploadProps) => void;
    parentBlock?: (IParagraphBlock | IMultipleChoiceParagraphBlock),
    childBlock?: (IParagraphBlock | IMultipleChoiceParagraphBlock | IMultipleChoice),
};

const FileUploadTestComponent = ({...props}: FileUploadTestComponentProps) => {

    const { handleFileSelection, selectedFiles, handleFileUpload, parentBlock, childBlock } = props;

    const _handleUploadedFiles = async (uploadedFiles: IFileUploadBlock[]) =>  {
        console.log('log IFileUploadBlock', uploadedFiles, uploadedFiles?.length)
        // dispatch an action to create an image or video or file block
        // I need to add the id of the new block to the parent block's child collection
        // I need insert the image object at the click location or at some location determined somehow
        // I need to save the form data somewhere in the backend...????
    }

    const uploadProgressStatus = ( uploadedFiles: IFileUploadBlock[], progress: number ) => {
        if ( progress ) {
            uploadedFiles.forEach(file => {
                file.progress = progress;
                const updateFile = props?.uploadedFiles?.find(_file => _file?.file?.name === file?.file?.name);
                if ( updateFile ) {
                    updateFile.progress = progress;
                } else {
                    props.uploadedFiles?.splice(0, 0, file);
                }
                console.log('upload Progress',uploadedFiles?.length, props.uploadedFiles?.length)
            })
        }
    }

    const fileUploadProps: handleFileUploadProps = {
        parentBlock: parentBlock as unknown as (IParagraphBlock | IMultipleChoiceParagraphBlock), 
        childBlock: childBlock as unknown as (IParagraphBlock | IMultipleChoiceParagraphBlock | IMultipleChoice),
        selectedFiles,
        uploadProgressStatus,
    };

  return (
    <>
        <input 
            data-testid="paragraph-block-file-upload-input"
            id="FileUploadTestComponent-file-upload-input" 
            multiple
            type="file" 
            accept="image/*, video/*" 
            onChange={e => handleFileSelection(e, selectedFiles)} 
        />

        <button 
            data-testid="paragraph-block-file-upload-input-button"
            onClick={_e => handleFileUpload(fileUploadProps)}
        ></button>
    </>
   
  );
};

export default FileUploadTestComponent