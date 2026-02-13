import type { IFileUploadBlock, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../types";
import type { EditorBlockFactoryProps } from "./helpers";
import { EditorBlockTypeEnum } from "../../../enums";
import MultipleChoiceParagraphBlockComponent from "../../components/MultipleChoiceParagraphBlockComponent";
import ParagraphBlockComponent from "../../components/ParagraphBlockComponent";
import VideoBlockComponent from "../../components/VideoBlockComponent";
import ImageBlockComponent, { ImageBlock } from "../../components/ImageBlockComponent";

export default class EditorBlockRenderer {

    static renderBlock({...props}: EditorBlockFactoryProps) {
        try {
            if (!props) return <div>{`Create block props is not defined!`}</div>

            const { block, index, cursorData, fileManager, editorBlocks, editorOperations } = props;
            
            switch (block.tag) {
                case EditorBlockTypeEnum.paragraph:
                    return <ParagraphBlockComponent
                            block={block as IParagraphBlock}
                            index={index}
                            editorOperations={editorOperations}
                            cursorData={cursorData!}
                            fileManager={fileManager}
                        >
                        {(childrenNodes) => (
                            <>
                            {childrenNodes.map(childNode => {
                                const childBlock = editorBlocks.find(block => block?.id === childNode );
                                if ( childBlock && childBlock?.tag === EditorBlockTypeEnum.image ) {
                                    const fileBlock = (childBlock as unknown as IFileUploadBlock);
                                    return <ImageBlockComponent key={fileBlock?.id} {...{block: fileBlock, cursorData, editorOperations}}/>
                                }
                            })}
                            </>
                          )}  
                        </ParagraphBlockComponent>
                case EditorBlockTypeEnum.multipleChoiceParagraph:
                    return <MultipleChoiceParagraphBlockComponent
                            block={block as IMultipleChoiceParagraphBlock}
                            index={index}
                            editorOperations={editorOperations}
                            cursorData={cursorData!}
                            fileManager={fileManager}
                        >
                        {(childrenNodes) => (
                         <>
                          {childrenNodes.map(childNode => {
                                const childBlock = editorBlocks.find(block => block?.id === childNode );
                                if ( childBlock && childBlock?.tag === EditorBlockTypeEnum.image ) {
                                    const fileBlock = (childBlock as unknown as IFileUploadBlock);
                                    return <ImageBlockComponent key={fileBlock?.id} {...{block: fileBlock, cursorData, editorOperations}}/>
                                }
                            })}
                          </>
                          )}  
                        </MultipleChoiceParagraphBlockComponent>
                // case EditorBlockTypeEnum.image:
                //     return <ImageBlockComponent
                //                 block={(block as unknown as IFileUploadBlock)}
                //                 clickEventData={clickData}
                //         /> 
                // case EditorBlockTypeEnum.video:
                //     return <VideoBlockComponent
                //             block={block as IFileUploadBlock}
                //             index={index}
                //             clickData={clickData}
                //             onMouseUp={onMouseUp}
                //             onMouseDown={onMouseDown}
                //         />;
            default:
                <div>{`Unknown block type!`}</div>
            }
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }
}
