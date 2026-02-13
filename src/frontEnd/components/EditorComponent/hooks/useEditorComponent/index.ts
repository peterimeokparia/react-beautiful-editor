import type { EditorBlockState } from "../../../../../types";
import { useCallback, useEffect } from "react";
import { useAppSelector } from "../../../../store";
import { editorBlockSelector } from "../../../../store/features/editorReducerSlice";

export const useEditorComponent = ({...props}) => {   
    const blocks = (useAppSelector( editorBlockSelector ) as unknown as EditorBlockState);
    
    useEffect(() => {}, [ blocks ]);

    const {
        editorOperations
    } = props

    const handleSelectionData = useCallback(() => {   
        editorOperations?.decoratorManagerListener.handleSelection();      
    }, []);
    
    const handleClick = useCallback(( mouseEvent: React.MouseEvent<HTMLElement> ) => {  
        editorOperations?.mouseEventListener.handleClickEvent(mouseEvent);      
    }, []);
    
    const onContentUpload = useCallback(( parentId: string, id: string, file: File ) => {   
        console.log('onContentUpload', parentId, id, file?.name) 
    }, []);

    return {
        blocks, 
        handleSelectionData,
        handleClick,
        onContentUpload
    };
};