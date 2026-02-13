import React, { memo } from 'react';
import type { EditorParagraphBlockManagerProps } from './helpers';
import { EditorBlockTypeEnum } from '../../../enums';
import { useEditorParagraphBlockManagerComponent } from './hooks/useEditorParagraphBlockManagerComponent';
import EditorBlockRenderer from '../../renderer/EditorBlockRenderer';

const EditorParagraphBlockManagerComponent: React.FC<EditorParagraphBlockManagerProps> = memo<EditorParagraphBlockManagerProps>(( { ...props } ) => {
  const { index, block, cursorData, fileManager, editorOperations } = props;

  const {
    editorBlocks,
    newBlockType,
    addBlockNode,
    handleTypeChange
  } = useEditorParagraphBlockManagerComponent();
  
return (
  <div style={{ display: (block.tag === EditorBlockTypeEnum.image) ? 'none' : "", border: '1px solid #ccc', padding: '20px', maxWidth: '1500px' }}>
    <h1>Editor Paragraph Block Manager</h1>
    <div style={{ marginBottom: '20px'}}>
      <select value={newBlockType} onChange={handleTypeChange}>
        <option value={EditorBlockTypeEnum.paragraph}>Paragraph</option>
        <option value={EditorBlockTypeEnum.multipleChoiceParagraph}>Multiple Choice</option>
      </select>
      <button onClick={() => addBlockNode( 0, newBlockType )}>Add Block</button>
    </div>
    <div className="editor-container" style={{ border: '1px solid #ccc', padding: '20px', maxWidth: '1500px' }}>
      <div key={block.id} style={{ marginBottom: '15px'}}>
        {
          EditorBlockRenderer.renderBlock({...{block, 
            index, 
            cursorData, 
            editorOperations,
            fileManager,
            editorBlocks,
          }})
        }
      </div>
    </div>
  </div>
  );
});

export default EditorParagraphBlockManagerComponent;
