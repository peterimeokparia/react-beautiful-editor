import type { EditorBlockState, IFileUploadBlock } from "../../../../../types";
import type { ImageContextMenu, UseImageBlockComponentProps } from "../../types";
import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../../store";
import { deleteFileUploadBlock, editorBlockSelector, updateFileUploadBlock } from "../../../../store/features/editorReducerSlice";
import { EditorFileUploadActionEnum, EditorPositionTypeEnum } from "../../../../../enums";
       
export const useImageBlockComponent = (props: UseImageBlockComponentProps) => {
    const blocks = (useAppSelector( editorBlockSelector ) as unknown as EditorBlockState);
    const { initialWidth } = props;
    const [ width, setWidth ] = useState(initialWidth ?? '100px');
    const [ alignment, setAlignment ] = useState<EditorPositionTypeEnum>( EditorPositionTypeEnum.left );
    const [ display, setDisplay ] = useState<boolean>(false);
    const [ contextMenu, setContextMenu ] = useState<ImageContextMenu>(null);
    const [ changeImagePosition, setChangeImagePosition ] = useState<boolean>(false);
    const [ changeOverlayTextPosition, setChangeOverlayTextPosition ] = useState<boolean>(false);
    const [ editOverlayText, setEditOverlayText ] = useState<boolean>(false);
    const [ showOverlayTextColorPicker, setShowOverlayTextColorPicker ] = useState<boolean>(false);
    const [ showOverlayTextBackgroundColorPicker, setShowOverlayTextBackgroundColorPicker ] = useState<boolean>(false);

    const dispatch = useAppDispatch();

    useEffect(() => {
    }, [ 
        blocks, 
        alignment, 
        display,
        showOverlayTextColorPicker,
        showOverlayTextBackgroundColorPicker
    ]);

    const getContainerStyle = (): React.CSSProperties => {
        const base: React.CSSProperties = { display: 'inline-block', margin: '10px', userSelect: 'none', verticalAlign: 'middle', position: 'relative' };

        if (alignment === EditorPositionTypeEnum.left) return {...base, float: EditorPositionTypeEnum.left, marginRight: '20px'};
        if (alignment === EditorPositionTypeEnum.right) return {...base, float: EditorPositionTypeEnum.right, marginLeft: '20px'};
        if (alignment === EditorPositionTypeEnum.center) return { ...base, display: 'block', margin: '10px auto', textAlign: EditorPositionTypeEnum.center };
        
        return base;
    };

    const handlePositionAlignment = useCallback(( position: EditorPositionTypeEnum ) => {
        setAlignment( position );
        handleContextMenuOnBlur();
    }, []);

    const handleDisplay = useCallback(( displayValue: boolean ) => {
        setDisplay( displayValue );
    }, []);

    const handleUpdatingImageBlockData = useCallback((id: string, partialFileBlockUpdateData: Partial<IFileUploadBlock>) => {
        dispatch( updateFileUploadBlock({ type: EditorFileUploadActionEnum.UpdateFileBlock, id, partialFileBlockUpdateData  }) );
    }, []);

    const handleDeletingImageBlock = useCallback((id: string, parentId: string) => {
        dispatch( deleteFileUploadBlock({ type: EditorFileUploadActionEnum.DeleteFileBlock, id, parentId }) );
    }, []);

    const handleChangeImagePosition = useCallback(( contextMenuItem: boolean ) => {
        handleCloseContextMenu();
        setChangeImagePosition( contextMenuItem );
    }, []);

    const handleChangeOverlayTextPosition = useCallback(( contextMenuItem: boolean ) => {
        handleCloseContextMenu();
        setChangeOverlayTextPosition( contextMenuItem );
    }, []);

    const handleEnableEditOverlayText = useCallback(( contextMenuItem: boolean ) => {
        handleCloseContextMenu();
        setEditOverlayText( contextMenuItem );
    }, []);

    const handleShowOverlayTextColorPicker = useCallback(( contextMenuItem: boolean ) => {
        handleCloseContextMenu();
        setShowOverlayTextColorPicker( contextMenuItem );
    }, []);

    const handleShowOverlayTextBackgroundColorPicker = useCallback(( contextMenuItem: boolean ) => {
        handleCloseContextMenu();
        setShowOverlayTextBackgroundColorPicker( contextMenuItem );
    }, []);

    const handleOverlayTextInput = ( id: string, overlayText: string ) => {
        handleUpdatingImageBlockData( id, { overlayText });
        handleEnableEditOverlayText!( false );
    };

    const handleOverlayColorPickerChange = ( id: string, color: any ) => {
        if ( showOverlayTextBackgroundColorPicker ) {
            handleShowOverlayTextBackgroundColorPicker!( false ); 
            handleUpdatingImageBlockData( id, { overlayTextBackgroundColor: color });
        }

        if ( showOverlayTextColorPicker ) {
            handleShowOverlayTextColorPicker!( false );
            handleUpdatingImageBlockData( id, { overlayTextColor: color });
        }
    };

    const handleContextMenuOnBlur = useCallback(() => {
          alert('onblurcalled')
          handleChangeImagePosition( false );
          handleChangeOverlayTextPosition( false );
          handleEnableEditOverlayText( false );
          handleShowOverlayTextColorPicker( false );
          handleShowOverlayTextBackgroundColorPicker( false );
          handleCloseContextMenu();
    }, []);

    const handleContextMenu = useCallback((event: React.MouseEvent) => {
        event.preventDefault();
    
        setContextMenu(
          contextMenu === null
            ? {
                mouseX: event.clientX + 2,
                mouseY: event.clientY - 6,
              }
            : // repeated contextmenu when it is already open closes it with Chrome 84 on Ubuntu
              // Other native context menus might behave different.
              // With this behavior we prevent contextmenu from the backdrop to re-locale existing context menus.
              null,
        );
    
        // Prevent text selection lost after opening the context menu on Safari and Firefox
        const selection = document.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
    
          setTimeout(() => {
            selection.addRange(range);
          });
        }
      }, []);
    
      const handleCloseContextMenu = () => {
        setContextMenu(null);
      };
            
    return {
        width,
        display,
        alignment,
        contextMenu,
        changeImagePosition,
        changeOverlayTextPosition,
        editOverlayText,
        showOverlayTextColorPicker,
        showOverlayTextBackgroundColorPicker,
        handleOverlayColorPickerChange,
        handleOverlayTextInput,
        handleUpdatingImageBlockData,
        handleDeletingImageBlock,
        handleDisplay,
        handleContextMenu,
        handleCloseContextMenu,
        handlePositionAlignment,
        handleChangeImagePosition,
        handleChangeOverlayTextPosition,
        handleEnableEditOverlayText,
        handleShowOverlayTextColorPicker,
        handleShowOverlayTextBackgroundColorPicker,
        handleContextMenuOnBlur,
        setAlignment,
        setWidth, 
        getContainerStyle
    };
};