
import React, { memo } from "react";
import type { FileBlockProps } from "../DefaultFileBlockComponent/helpers";
import DeleteIcon from '@mui/icons-material/Delete';

const VideoBlockComponent: React.FC<FileBlockProps> = memo<FileBlockProps>(({...props}) => {
  const { block, index, onMouseUp, onMouseDown } = props;
  return (
      <>
        <video id={block?.id} className={`editor-file-block-wrapper ${block?.tag} ${index}`} data-testid="video-block"
          src={block?.src}
          style={{ border: '1px solid #ccc', padding: '8px', minHeight: '1em' }}
          onMouseUp={onMouseUp}
          onClick={onMouseDown}
        />
        <>
          <h3>{block?.caption}</h3>
        </>
        <> 
          <DeleteIcon className={`editor-paragraph-block-wrapper-delete-btn`}/>
        </>
      </>
  );

});

export default VideoBlockComponent;
