
import React, { memo } from "react";
import type { FileBlockProps } from "./helpers";
import DeleteIcon from '@mui/icons-material/Delete';


const DefaultFileBlockComponent: React.FC<FileBlockProps> = memo<FileBlockProps>(({...props}) => {
  const { block, index, onMouseUp, onMouseDown } = props;

  return (
      <>
        <p id={block?.id} className={`editor-block-wrapper ${block?.tag} ${index}`} data-testid="paragraph-block"
          contentEditable={false}
          suppressContentEditableWarning={true}        
          style={{ border: '1px solid #ccc', padding: '8px', minHeight: '1em' }}
          onMouseUp={onMouseUp}
          onClick={onMouseDown}
        >
          {
            <>
                `Current file` <a href={block?.src} target="_blank" rel="noopener noreferrer">{block?.src.split('/').pop()}</a>
            </>
          }
        </p>
        <> 
          <DeleteIcon className={`editor-paragraph-block-wrapper-delete-btn`}/>
        </>
      </>
  );

});

export default DefaultFileBlockComponent;
