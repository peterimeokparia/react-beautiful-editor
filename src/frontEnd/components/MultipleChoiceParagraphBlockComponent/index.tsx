import * as React from 'react';
import type { IMultipleChoiceBlockProps } from "./helpers";
import { EditorBlockTypeEnum } from "../../../enums";
import { useMultipleChoiceParagraphBlockComponent } from "./hooks/useMultipleChoiceParagraphBlockComponent";
import MultipleChoiceOptionBlockComponent from "./components/MultipleChoiceOptionBlockComponent";
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import FileInputComponent from '../FileInputComponent';
import LinearProgressBarWithLabelComponent from '../LinearProgressBarWithLabelComponent';
import type { IParagraphBlock, IMultipleChoice, IMultipleChoiceParagraphBlock } from '../../../types';

const MultipleChoiceParagraphBlockComponent: React.FC<IMultipleChoiceBlockProps> = (({...props}) => {
  const { block, index, cursorData, fileManager, editorOperations, children } = props;

  const {
    editorRef,
    addBlockNode,
    handleEditorBlockHtmlChange,
    deleteBlockNode,
    addMultipleChoiceOption,
  } = useMultipleChoiceParagraphBlockComponent( props );


  const handleClickEvent = ( block: IParagraphBlock | IMultipleChoice | IMultipleChoiceParagraphBlock ) => {
    console.log('handleClickEvent: editorOperations', editorOperations, block)
  }

  return (
    <div key={block?.id} className={`editor-block multiple-choice-block ${block?.tag} ${index}`} style={{ border: '2px solid #000', padding: '15px' }} data-testid="main-div">
      <>
        <div 
          onClick={() => handleClickEvent(block)}
          onMouseOver={() => handleClickEvent(block)}
          onMouseEnter={() => handleClickEvent(block)}
        >
            {`@@@@@@@@@ tool bar here!`}
        </div>
        <p
          key={block?.id} 
          id={block?.id}  
          data-testid="paragraph-block"
          ref={(editorRef)}
          contentEditable={true}
          spellCheck="true" 
          suppressContentEditableWarning={true}
          onMouseUp={(e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => editorOperations?.decoratorManagerListener.handleSelection(e)}
          onClick={(e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => editorOperations?.mouseEventListener.handleClickEvent(e)}
          onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => addBlockNode( e, index, EditorBlockTypeEnum.multipleChoiceParagraph )}
          onInput={evt => handleEditorBlockHtmlChange(block?.id, block?.id, (evt?.target as unknown as HTMLInputElement)?.textContent )}
          style={{ border: '2px solid #ccc', padding: '15px', minHeight: '1em' }}
        >
          { children && children(block?.children) }
        </p>
        <>
          <>
          { fileManager.selectedInputId === 'multipleChoiceParagraphBlockComponent-block-file-upload-input' && <LinearProgressBarWithLabelComponent value={fileManager?.uploadProgress!}/> }
          </>
            <FileInputComponent {...{
                block, 
                cursorData,
                inputId: 'multipleChoiceParagraphBlockComponent-block-file-upload-input',
                fileManager
              }}
            />
          <>
            <DeleteIcon 
              className={`editor-paragraph-block-wrapper-delete-btn`}  
              onClick={() => deleteBlockNode(block?.id)}
            />
          </>
        </>
      </> 
      { ( !block?.choices || block?.choices?.length === 0 ) 
          ? <AddCircleIcon data-testid="add-new-input-option-radio-btn" onClick={() => addMultipleChoiceOption(crypto.randomUUID(), block?.id, index)}/>
          : block?.choices!.map((choice, index) => (
              <MultipleChoiceOptionBlockComponent 
                key={choice?.id} 
                {...{ 
                  block,
                  choice,
                  index,
                  cursorData,
                  fileManager,
                  editorOperations
                }}
              />
            ))
      }
    </div>
  );
});

export default MultipleChoiceParagraphBlockComponent;
