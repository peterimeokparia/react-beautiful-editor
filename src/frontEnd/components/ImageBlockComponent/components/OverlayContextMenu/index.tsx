import * as React from 'react';
import { memo, useCallback, type ReactNode } from "react";
import type { ImageContextMenu } from "../../types";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import VerticalAlignCenterSharpIcon from '@mui/icons-material/VerticalAlignCenterSharp';
import SyncAltSharpIcon from '@mui/icons-material/SyncAltSharp';
import EditNoteSharpIcon from '@mui/icons-material/EditNoteSharp';
import PaletteSharpIcon from '@mui/icons-material/PaletteSharp';
import PaletteTwoToneIcon from '@mui/icons-material/PaletteTwoTone';

type ImageContextMenuProps = {
  contextMenu: ImageContextMenu;
  handleCloseContextMenu: () => void;
  handleChangeImagePosition: ( contextMenuItem: boolean ) => void;
  handleChangeOverlayTextPosition: ( contextMenuItem: boolean ) => void;
  handleEnableEditOverlayText: ( contextMenuItem: boolean ) => void;
  handleShowOverlayTextColorPicker: ( contextMenuItem: boolean ) => void;
  handleShowOverlayTextBackgroundColorPicker: ( contextMenuItem: boolean ) => void;
  handleContextMenu?: (event: React.MouseEvent<Element, MouseEvent>) => void;
};

export const OverlayContextMenu: React.FC<ImageContextMenuProps> = memo<ImageContextMenuProps>(({
   contextMenu,
   handleCloseContextMenu,
   handleChangeImagePosition,
   handleChangeOverlayTextPosition,
   handleEnableEditOverlayText,
   handleShowOverlayTextColorPicker,
   handleShowOverlayTextBackgroundColorPicker
}: ImageContextMenuProps): ReactNode => { 

  return (
    <> 
      <Menu
        open={contextMenu !== null}
        onClose={handleCloseContextMenu}
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
      >
        {/* violet, red, white, green, yellow, orange, red */}
        <MenuItem
          className={'hvr-buzz'}
          style={{backgroundColor: 'lightblue', margin: 10, cursor: 'pointer' }} 
          onClick={() => handleChangeImagePosition(true)}
        >
          <SyncAltSharpIcon style={{ margin: 10 }}/>
          Image Position
        </MenuItem>
        <MenuItem 
          className={'hvr-buzz'}
          style={{backgroundColor: 'violet', margin: 10, cursor: 'pointer'  }}
          onClick={() => handleChangeOverlayTextPosition(true)}
        >
          <VerticalAlignCenterSharpIcon style={{ margin: 10}}/>
          Overlay Text Position
        </MenuItem>
        <MenuItem
          className={'hvr-buzz'}
          style={{backgroundColor: 'lightblue', margin: 10, cursor: 'pointer' }} 
          onClick={() => handleEnableEditOverlayText(true)}
        >
          <EditNoteSharpIcon style={{ margin: 10 }}/>
          Edit Overlay Text
        </MenuItem>
        <MenuItem
          className={'hvr-buzz'} 
          style={{backgroundColor: 'violet', margin: 10, cursor: 'pointer' }}
          onClick={() => handleShowOverlayTextColorPicker(true)}
        >
          <PaletteSharpIcon  style={{ margin: 10 }}/>
          Overlay Text Color
        </MenuItem>
        <MenuItem
          className={'hvr-buzz'} 
          style={{backgroundColor: 'lightblue', margin: 10, cursor: 'pointer' }}
          onClick={() => handleShowOverlayTextBackgroundColorPicker(true)}
        >
          <PaletteTwoToneIcon style={{ margin: 10 }}/>
          Overlay Text Background Color
        </MenuItem>
      </Menu>
    </>
  );
});