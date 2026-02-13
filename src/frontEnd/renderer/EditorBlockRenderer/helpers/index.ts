import type EditorOperationsManager from "../../../../operations/editorOperationsManager";
import type { IBaseBlock, IMessageData } from "../../../../types";
import type { fileUploadProps } from "../../../components/EditorParagraphBlockManagerComponent/helpers";

export type EditorBlockFactoryProps = {    
    block: IBaseBlock;
    index: number;
    cursorData: IMessageData | undefined;
    fileManager: fileUploadProps,
    editorBlocks: IBaseBlock[];
    editorOperations: EditorOperationsManager;
    childBlock?: IBaseBlock;
};