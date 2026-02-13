import type { IEditorComponentProps } from "./helpers/paragraphBlock";
import { addFormatTag, manageFormatTag } from "../../toolbar/style";
import { useEditorComponent } from "./hooks/useEditorComponent";
import { useFileUpload } from "../hooks/useFileUpload";
import EditorParagraphBlockManagerComponent from "../EditorParagraphBlockManagerComponent";
import ToolBarComponent from "../ToolBarComponent";
import type { IEditorBlock } from "../../../types";
import { EditorBlockTypeEnum } from "../../../enums";

const EditorComponent = ({ ...props }: IEditorComponentProps) => {

    const { cursorData, selectionData, editorOperations } = props;

    const {
        blocks, 
    } = useEditorComponent( props );

    const fileManager = useFileUpload( cursorData!, editorOperations );

    return <div className='editor-container'>
        <button onClick={() => addFormatTag('highlight', selectionData, editorOperations?.selectionNodeDecoratorManager)}>{`Add Highlight`}</button>
        <button onClick={() => manageFormatTag('highlight', selectionData, editorOperations?.selectionNodeDecoratorManager)}>{`Remove Highlight`}</button>
        { blocks.editorBlocks.map(( block, index ) => (
            <div key={block?.id}>
            <div>`blockId:{block?.id}, blockFromStateLength: {blocks?.editorBlocks?.length}`</div>
                <div style={{ padding: '50px' }}>
                { block?.tag !== EditorBlockTypeEnum.image &&  <ToolBarComponent {...{
                        block: (block as unknown as IEditorBlock) , 
                        editorOperations, 
                        inputId: `file-upload-input-${block?.id}`,
                        fileManager,
                        cursorData: cursorData!
                    }}/> 
                } 
                </div>      
                <EditorParagraphBlockManagerComponent
                    key={ block.id }
                    tag={ block.tag }
                    index={ index }
                    block={ block }
                    editorOperations={ editorOperations }
                    cursorData={ cursorData }
                    fileManager={fileManager}
                />
            </div>
        ))}
        <h2>Merged Data (JSON Output) : remove</h2>
        <pre style={{ background: '#f4f4f4', padding: '10px' }}>
            {JSON.stringify( blocks, null, 2)}
        </pre>
    </div>
}

export default EditorComponent;