import React, { memo } from 'react';
import type { MultipleChoiceBlockProps } from "./helpers";
import { useMultipleChoiceOptionBlockComponent } from './hooks/useMultipleChoiceOptionBlockComponent';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import FileInputComponent from '../../../FileInputComponent';
import LinearProgressBarWithLabelComponent from '../../../LinearProgressBarWithLabelComponent';

const MultipleChoiceOptionBlockComponent: React.FC<MultipleChoiceBlockProps> = memo<MultipleChoiceBlockProps>( ( { ...props } ) => {
  const { block, choice, index, cursorData, editorOperations, fileManager } = props;

  const {
    addMultipleChoiceOption,
    handleMultipleChoiceOptionBlockHtmlChange,
    handleMultipleChoiceChange,
    deleteMultipleChoiceOption,
  } = useMultipleChoiceOptionBlockComponent( props );

  return (
    <div key={block?.id} id={block?.id} className={`editor-block multiple-choice-block ${block?.tag}`} style={{ border: '2px solid #000', padding: '15px' }}> 
      {
        <div key={choice?.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
          <input
            type="radio"
            name={`choice-${block?.id}`}
            onChange={(e) => handleMultipleChoiceChange(choice?.id, block?.id, e?.target)}
          />
          <>
            <p 
              id={choice?.id}  
              contentEditable={true}
              spellCheck="true" 
              suppressContentEditableWarning={true}
              onMouseUp={(e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => editorOperations?.decoratorManagerListener.handleSelection(e)}
              onClick={(e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => editorOperations?.mouseEventListener.handleClickEvent(e)}
              onInput={evt => handleMultipleChoiceOptionBlockHtmlChange(choice?.id, block?.id, 
                (evt?.target as unknown as HTMLParagraphElement)?.textContent
              )}
              style={{ border: '2px solid #ccc', padding: '15px', minHeight: '1em' }}            />
          </> 
          <div> 
            <>
            { fileManager.selectedInputId === 'multipleChoiceOptionBlockComponent-paragraph-block-file-upload-input' && <LinearProgressBarWithLabelComponent value={fileManager?.uploadProgress!}/> }
            </>
            <span className="editor-paragraph-option-add-delete-btn-container">
              <div>
                <AddCircleIcon className="editor-paragraph-block-wrapper-add-btn" style={{ marginLeft: '5px', marginRight: '5px'}}  onClick={() => addMultipleChoiceOption(choice?.id, block?.id, index)}/>
              </div>
              <div>
                 <RemoveCircleIcon  className="editor-paragraph-block-wrapper-delete-btn" style={{ marginLeft: '5px', marginRight: '5px'}}  onClick={() => deleteMultipleChoiceOption(choice?.id, block?.id)}/>
              </div>
            </span>
            <FileInputComponent {...{
                block,
                childBlock: choice,
                inputId: 'multipleChoiceOptionBlockComponent-paragraph-block-file-upload-input',
                cursorData,
                fileManager
              }}
            />
          </div> 
        </div>
    }
    </div>
  )
  
})

export default MultipleChoiceOptionBlockComponent;
