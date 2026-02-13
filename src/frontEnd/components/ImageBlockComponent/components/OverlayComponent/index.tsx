import { memo, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { IFileUploadBlock, OverlayPosition } from "../../../../../types";
import type { ImagePositionComponentProps } from "../../types";
import { updateFileUploadBlock } from "../../../../store/features/editorReducerSlice";
import { EditorFileUploadActionEnum, OverlayPositionEnum } from "../../../../../enums";
import ColorPickerComponent from "../../../ColorPickerComponent";

export const OverlayComponent: React.FC<Partial<ImagePositionComponentProps>> = memo<Partial<ImagePositionComponentProps>>(({
    block,
    changeOverlayTextPosition,
    editOverlayText,
    showOverlayTextColorPicker,
    showOverlayTextBackgroundColorPicker,
    handleOverlayColorPickerChange,
    handleOverlayTextInput,
}: Partial<ImagePositionComponentProps>): ReactNode => { 
    
    const [ showHideOverlay, setShowHideOverlay ] = useState<boolean>(false);
    const [ showHideOverlayBackground, setShowHideOverlayBackground ] = useState<boolean>(false);
    const [ backgroundColor, setBackgroundColor ] = useState<string>();  // move to hook ... needs to be saved
    const [ overlayTextPosition, setOverlayTextPosition ] = useState<OverlayPosition>( OverlayPositionEnum.Middle );
    const [ color, setColor ] = useState<string>(); // move to hook ... needs to be saved
    const [ overlayText, setOverlayText ] = useState<string>('sfdfdsfsdfsd'); // move to hook ... needs to be saved

    const inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
    }, [ 
        showHideOverlay, 
        showHideOverlayBackground, 
        backgroundColor,
        overlayTextPosition,
        color,
        overlayText,
        showOverlayTextColorPicker,
        showOverlayTextBackgroundColorPicker
    ]);

    const handleInputText = ( text: string ) => {
        setOverlayText( text ); // check
    };

    const handleColorPickerOnChange = ( color: any ) => {
        if ( showOverlayTextBackgroundColorPicker ) {
            setBackgroundColor( color?.color );
            handleOverlayColorPickerChange!( block?.id!, color?.color );
        }

        if ( showOverlayTextColorPicker ) {
            setColor( color?.color );
            handleOverlayColorPickerChange!( block?.id!, color?.color );
        }
    };

    const handleTextInputOnBlur = () => {
        if ( editOverlayText ) {
            handleOverlayTextInput!( block?.id!, overlayText );
        }
    };

    console.log('OverlayComponent-blockData', block)

    return (
       <div 
        className={`overlay-${overlayTextPosition}`}
        data-testid="overlay-component"
       > 
       { ( showOverlayTextColorPicker || showOverlayTextBackgroundColorPicker ) && 
            <ColorPickerComponent handleChange={handleColorPickerOnChange} />
       }

        { ( editOverlayText ) && 
            <input
                data-testid="overlayTextInput"
                ref={inputRef}
                id={crypto.randomUUID()} // move id outside
                onChange={e => handleInputText(e?.target.value)}
                value={overlayText} 
                onBlur={handleTextInputOnBlur}
            />
        }

        { (! ( editOverlayText || 
                showOverlayTextColorPicker || 
                showOverlayTextBackgroundColorPicker ||
                changeOverlayTextPosition  
            )) &&

            <span 
                className={"overlay-background"}
                style={{ 
                    backgroundColor: backgroundColor ?? block?.overlayTextBackgroundColor, 
                    color: color ?? block?.overlayTextColor
                }}
            > 
                { block?.overlayText ?? overlayText }
            </span>  
        }
       </div>
  );
});