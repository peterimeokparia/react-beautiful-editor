
import React, { memo } from "react";
import type { ParagraphBlockProps } from "./helpers";
import type { IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../types";
import type { fileUploadProps } from "../EditorParagraphBlockManagerComponent/helpers";
import type EditorOperationsManager from "../../../operations/editorOperationsManager";
import { EditorBlockTypeEnum } from '../../../enums';
import { useParagraphBlockComponent } from "./hooks/useParagraphBlockComponent";
import DeleteIcon from '@mui/icons-material/Delete';
import LinearProgressBarWithLabelComponent from "../LinearProgressBarWithLabelComponent";
import ToolBarComponent from "../ToolBarComponent";

export type useParagraphBlockComponentProps = {
  cursorData: IMessageData;
  fileManager: fileUploadProps;
  editorOperations?: EditorOperationsManager;
};

export type ParentBlockType = IParagraphBlock | IMultipleChoiceParagraphBlock;
export type ChildBlockType = IMultipleChoice | undefined;
export type HandleMouseDownProps = {
  event: React.MouseEvent<HTMLElement>;
};

const ParagraphBlockComponent: React.FC<ParagraphBlockProps> = memo<ParagraphBlockProps>(({...props}) => {
  const { block,index, fileManager, cursorData, editorOperations, children } = props;
  
  const {
    editorRef,
    handleEditorBlockHtmlChange,
    handleMouseUp,
    handleClick,
    handleKeyboardDownEvent,
    deleteBlockNode,
  } = useParagraphBlockComponent({cursorData, fileManager, editorOperations});

  return (
      <>
        <p
          style={{ 
            border: '1px solid green', //#ccc 
            padding: '8px', 
            minHeight: '1em', 
            width: '77vw'
          }}
          key={block?.id} 
          id={block?.id} className={`editor-block-wrapper ${block?.tag} ${index}`} data-testid="paragraph-block"
          ref={(editorRef)}
          contentEditable={true}
          suppressContentEditableWarning={true}
          spellCheck="true" 
          onInput={(e: any ) => handleEditorBlockHtmlChange( block?.id, block?.id, (e?.target as unknown as HTMLParagraphElement)?.textContent)}
          onKeyDown={(e: React.KeyboardEvent<HTMLElement | HTMLParagraphElement>) => handleKeyboardDownEvent( e, index, EditorBlockTypeEnum.paragraph )}
          onMouseUp={(e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => handleMouseUp(e)}
          onClick={(e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => handleClick(e)}
        >
          { children && children(block?.children) }
        </p>
        <> 
          {/* <>
          { (fileManager.selectedInputId === 'paragraph-block-file-upload-input' && 
            editorOperations?.selectedParentBlock?.id === block?.id
          ) && <LinearProgressBarWithLabelComponent value={fileManager?.uploadProgress!}/> }
          </> */}
          <>
            <DeleteIcon 
              className={`editor-paragraph-block-wrapper-delete-btn`}  
              onClick={() => deleteBlockNode(block?.id)}
            />
          </>
        </>
      </>
  );

});

export default ParagraphBlockComponent;
