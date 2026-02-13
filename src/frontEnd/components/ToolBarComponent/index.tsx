import { useState } from "react";
import type { IEditorBlock, IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../types";
import type EditorOperationsManager from "../../../operations/editorOperationsManager";
import type { fileUploadProps } from "../EditorParagraphBlockManagerComponent/helpers";
import FileInputComponent from "../FileInputComponent";
import './style.css'; // Import the CSS file for styling

export type ToolBarComponentProps = {
    block: IEditorBlock, 
    inputId: string,
    fileManager: fileUploadProps,
    cursorData: IMessageData;
    childBlock?: IMultipleChoice;
    editorOperations?: EditorOperationsManager;
    handleClickEvent?: (block: IParagraphBlock | IMultipleChoice | IMultipleChoiceParagraphBlock ) => void;
};

type ParentBlock = IEditorBlock | IParagraphBlock | IMultipleChoiceParagraphBlock;

type ChildBlock = IMultipleChoice;

const ToolBarComponent: React.FC< ToolBarComponentProps> = ({...props}) => {
  const [isHovered, setIsHovered] = useState(false);

  const { block, editorOperations, inputId, handleClickEvent, childBlock, cursorData, fileManager } = props;

  const handleClick = () => {
    if (handleClickEvent) {
        handleClickEvent( editorOperations!.selectedParentBlock! )
    } 
  };

  const handleSettingHover = (
    block: ParentBlock, 
    display: boolean, 
    childBlock?: ChildBlock, 
) => {
    setBlock(block, childBlock);
    setIsHovered(display);
  }

  const setBlock = ( 
    block: ParentBlock,
    childBlock?: ChildBlock 
) => {
    console.log('handleClickEvent: editorOperations onHover', block, childBlock)
    editorOperations!.selectedParentBlock = block;
    if ( childBlock ) {
        editorOperations!.selectedChildBlock = childBlock;
    }
  }
  return (
    // The main container div manages the hover state
    <div
      className="toolbar-container"
      onMouseEnter={() => handleSettingHover(block, true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button className="main-button" onMouseOver={() => setBlock(block)}>Hover over me</button>
      
      {/* The toolbar content is conditionally rendered or styled based on the state */}
      <div className={`toolbar-content ${isHovered ? 'visible' : ''}`}>
        {/* Replace with your toolbar items/icons */}
        <button onClick={() => handleClick()}>Option 1: { block?.id }
        <FileInputComponent {...{
            block: editorOperations!.selectedParentBlock,
            childBlock,
            cursorData,
            inputId,
            fileManager,
            editorOperations
          }}
        />
        </button>
        <button onClick={() => handleClick()}>Option 2: { block?.id }</button>
        <button onClick={() => handleClick()}>Option 3: { block?.id }</button>
      </div>
    </div>
  );
};

export default ToolBarComponent;



// const ToolBarComponent: React.FC<FileInputComponent> = ( {...props} ) => {
//     const [ selectedInputId, setSelectedInputId ] = useState("");
//     const [ fileUploadError, setFileUploadError ] = useState("");

//     const fileInputRef = useRef<HTMLInputElement | null > ( null );

//     const { block, childBlock, inputId, fileManager } = props;

//     const handleSelectedFiles = useCallback(( selectedInputFiles: FileList ) => {
//         try {
//             if ( !selectedInputFiles ) throw Error('No files were selected!');
//             if ( !block ) throw Error('No parent block is defined!');
//             fileManager?.handleSelectedFiles(selectedInputFiles);
//         } catch (error:any) {
//             console.log('handleSelectedFiles', error);
//             setFileUploadError(error?.message);
//             throw error;
//         }
//     }, []);

//     const handleSelectedInputId = useCallback((inputId: string) => {
//         setSelectedInputId( inputId );
//         fileManager.handleSelectedInputId( inputId );
//     }, []);

//     useEffect(() => {
//         if ( fileInputRef?.current?.value ) {
//             fileInputRef!.current!.value = "";
//         }
//     });

//     return <>
//             { selectedInputId === inputId && fileUploadError && <h3>{fileUploadError}</h3> }
//             <>
//             <label 
//                 htmlFor={inputId}
//                 style={{marginRight: '10px', marginLeft: '10px', width: 1, height: 1}}
//             >  
//                 <input
//                     data-testid={inputId}
//                     id={inputId}
//                     ref={fileInputRef}
//                     multiple
//                     type="file"
//                     accept="image/*, video/*"
//                     style={{ display: 'none' }}
//                     onChange={e => handleSelectedFiles(e?.target!.files!)}
//                 />
//                 <UploadFileIcon className="input-label" onClick={() => handleSelectedInputId(inputId)}/>     
//             </label>
//             </>
//         </> 
// }

// export default ToolBarComponent;