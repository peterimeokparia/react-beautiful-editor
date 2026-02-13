import type { BlockType, IBaseBlock } from "../../../../types";

export type EditorBlockFactoryProps = {    
    tag: BlockType
    questionId?: string;
    block?: IBaseBlock;
    childBlock?: IBaseBlock;
};