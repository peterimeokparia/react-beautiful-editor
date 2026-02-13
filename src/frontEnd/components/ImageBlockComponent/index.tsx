
import React, { memo, type ReactNode } from "react";
import type { ImagePositionComponentProps, ImageProps, ImageBlockComponentProps } from "./types";
import { FormatImageLeft } from "../../icons/FormatImageLeft";
import { FormatImageFront } from "../../icons/FormatImageFront";
import { FormatImageRight } from "../../icons/FormatImageRight";
import { EditorPositionTypeEnum } from "../../../enums";
import { createPortal } from 'react-dom';
import { useImageBlockComponent } from "./hooks/useImageBlockComponent";
import { getImageParentContainer, setImageParentContainerRange } from "./helpers";
import { OverlayComponent } from "./components/OverlayComponent";
import { OverlayContextMenu } from "./components/OverlayContextMenu";
import './style/styles.css';

export const ImagePositionComponent: React.FC<Partial<ImagePositionComponentProps>> = memo<Partial<ImagePositionComponentProps>>(({ display, handlePositionAlignment, handleDisplay }: Partial<ImagePositionComponentProps>): ReactNode => { 
  return (
     <div 
      className="overlay-menu"
      onMouseEnter={() => handleDisplay!(true)}
      onMouseOver={() => handleDisplay!(true)}
      onMouseLeave={() => handleDisplay!(false)}
      onMouseOut={() => handleDisplay!(false)}
     >
      { display &&
      <>
        <FormatImageLeft
          className="hvr-wobble-top"
          height="48px"
          width="48px"
          color="#EA3323"
          toolTip="left"
          onClick={() => handlePositionAlignment!(EditorPositionTypeEnum.left)} 
        />
        <FormatImageFront
          className="hvr-buzz"
          height="48px" 
          width="48px" 
          color="#FFFFFF"
          toolTip="center"
          onClick={() => handlePositionAlignment!(EditorPositionTypeEnum.center)}
        />
        <FormatImageRight
          className="hvr-wobble-bottom" 
          height="48px"  
          width="48px" 
          color="#75FBFD"
          toolTip="right"
          onClick={() => handlePositionAlignment!(EditorPositionTypeEnum.right)}
        />
      </>
    }
    </div>
  );
});

export const ImageBlock: React.FC<ImageProps> = memo<ImageProps>(({ 
  block, 
  display,
  contextMenu,
  changeImagePosition,
  changeOverlayTextPosition,
  editOverlayText,
  showOverlayTextColorPicker,
  showOverlayTextBackgroundColorPicker,
  getContainerStyle,
  handleOverlayColorPickerChange,
  handleOverlayTextInput,
  handlePositionAlignment,
  handleDisplay,
  handleContextMenu,
  handleCloseContextMenu,
  handleChangeImagePosition,
  handleChangeOverlayTextPosition,
  handleEnableEditOverlayText,
  handleShowOverlayTextColorPicker,
  handleShowOverlayTextBackgroundColorPicker,
  handleContextMenuOnBlur,
  handleUpdatingImageBlockData,
  handleDeletingImageBlock
}: ImageProps): ReactNode => {

  const handleMouseLeave = () => {
    // alert('mouse leave called')
   // handleDisplay(false);
    handleContextMenuOnBlur();
  };
  return (
    <>
      <div
        onContextMenu={handleContextMenu}  
        style={ {...getContainerStyle(), cursor: 'context-menu' } } 
        // onMouseLeave={() => handleMouseLeave()}
        // onMouseOut={() => handleMouseLeave()}
      >
      <img
        id={block?.id}
        contentEditable={'false'}
        src={block?.src}
        onMouseLeave={() => handleMouseLeave()}
        onMouseOut={() => handleMouseLeave()}
      />
        <OverlayContextMenu{
          ...{ 
            contextMenu, 
            handleCloseContextMenu,
            handleChangeImagePosition,
            handleChangeOverlayTextPosition,
            handleEnableEditOverlayText,
            handleShowOverlayTextColorPicker,
            handleShowOverlayTextBackgroundColorPicker
        }}/>

        { (!changeImagePosition ) &&
            <OverlayComponent {
              ...{ 
                block,
                display, 
                handleCloseContextMenu,
                handleDisplay,
                handleOverlayColorPickerChange,
                handleOverlayTextInput,
                handleUpdatingImageBlockData,
                changeOverlayTextPosition,
                editOverlayText,
                showOverlayTextColorPicker,
                showOverlayTextBackgroundColorPicker,
                handleShowOverlayTextColorPicker,
                handleShowOverlayTextBackgroundColorPicker,
                handleEnableEditOverlayText
            }}/>
        }
    
        { changeImagePosition && (! ( 
            changeOverlayTextPosition || 
            editOverlayText || 
            showOverlayTextColorPicker ||
            showOverlayTextBackgroundColorPicker   
          )) &&// needs a clean way to reset this value
            <ImagePositionComponent {
              ...{ 
                display, 
                
                handlePositionAlignment, 
                handleDisplay
            }}/> 
        }
      </div>
      <> </>
    </>
  );
});

const ImageBlockComponent: React.FC<ImageBlockComponentProps> = memo<ImageBlockComponentProps>(({ block, editorOperations}: ImageBlockComponentProps): ReactNode => {
  try {
      const { 
        alignment, 
        display,
        contextMenu, 
        changeImagePosition,
        changeOverlayTextPosition,
        editOverlayText,
        showOverlayTextColorPicker,
        showOverlayTextBackgroundColorPicker,
        handleOverlayColorPickerChange,
        handleOverlayTextInput,
        getContainerStyle, 
        handlePositionAlignment, 
        handleDisplay,
        handleContextMenu, 
        handleCloseContextMenu,
        handleUpdatingImageBlockData,
        handleDeletingImageBlock,
        handleChangeImagePosition,
        handleChangeOverlayTextPosition,
        handleEnableEditOverlayText,
        handleShowOverlayTextColorPicker,
        handleShowOverlayTextBackgroundColorPicker,
        handleContextMenuOnBlur,
      } = useImageBlockComponent({...{ initialWidth: '200px' }});
      
      let parentContainer = document.getElementById(`span_${block?.id}`);
      if ( parentContainer ) {      
        return createPortal(
          <ImageBlock {
            ...{
              block, 
              alignment,
              editorOperations, 
              getContainerStyle, 
              contextMenu,
              display,
              changeImagePosition,
              changeOverlayTextPosition,
              editOverlayText,
              showOverlayTextColorPicker,
              showOverlayTextBackgroundColorPicker,
              handleOverlayColorPickerChange,
              handleOverlayTextInput,
              handleDisplay, 
              handleContextMenu,
              handleCloseContextMenu,
              handleChangeImagePosition,
              handleChangeOverlayTextPosition,
              handleEnableEditOverlayText,
              handleShowOverlayTextColorPicker,
              handleShowOverlayTextBackgroundColorPicker,
              handleContextMenuOnBlur,
              handlePositionAlignment, 
              handleUpdatingImageBlockData,
              handleDeletingImageBlock 
            }}
          />, 
        parentContainer!);
      }

      const { parentContainerSpan, selection, range } = getImageParentContainer( editorOperations, block );
       
      setImageParentContainerRange(range, selection, parentContainerSpan);
       return createPortal(
          <ImageBlock {
            ...{
              block, 
              alignment,
              editorOperations, 
              getContainerStyle, 
              contextMenu,
              display,
              changeImagePosition,
              changeOverlayTextPosition,
              editOverlayText,
              showOverlayTextColorPicker,
              showOverlayTextBackgroundColorPicker,
              handleOverlayColorPickerChange,
              handleOverlayTextInput,
              handleDisplay, 
              handleContextMenu,
              handleCloseContextMenu,
              handleChangeImagePosition,
              handleChangeOverlayTextPosition,
              handleEnableEditOverlayText,
              handleShowOverlayTextColorPicker,
              handleShowOverlayTextBackgroundColorPicker,
              handleContextMenuOnBlur,
              handlePositionAlignment, 
              handleUpdatingImageBlockData,
              handleDeletingImageBlock 
            }}
          />, 
        parentContainerSpan!);

    } catch (error) {
      console.log('error', error);
      throw error;      
   }
});

export default ImageBlockComponent;
