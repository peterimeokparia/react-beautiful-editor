import type { EditorPositionTypeEnum } from "../../../../enums";
import type EditorOperationsManager from "../../../../operations/editorOperationsManager";
import type { IFileUploadBlock, IMessageData } from "../../../../types";
import type { useFileUploadReturnProps } from "../../hooks/helpers";

export type ImagePositionComponentProps = {
  block: IFileUploadBlock,
  display: boolean,
  changeOverlayTextPosition: boolean;
  editOverlayText: boolean;
  showOverlayTextColorPicker: boolean;
  showOverlayTextBackgroundColorPicker: boolean;
  handleOverlayTextInput: (id: string, textInput: string) => void;
  handleOverlayColorPickerChange: (id: string, color: any) => void;
  handleShowOverlayTextColorPicker: ( contextMenuItem: boolean ) => void;
  handleShowOverlayTextBackgroundColorPicker: ( contextMenuItem: boolean ) => void;
  handleEnableEditOverlayText: ( contextMenuItem: boolean ) => void;
  handleDisplay: (displayValue: boolean) => void;
  handlePositionAlignment: ( position: EditorPositionTypeEnum ) => void;
  handleCloseContextMenu: () => void;
};

export type ImageBlockComponentProps = {
  block: IFileUploadBlock;
  editorOperations: EditorOperationsManager;
  cursorData?: IMessageData;
};

export type ImageProps = {
  block: IFileUploadBlock;
  display: boolean;
  contextMenu: ImageContextMenu;
  changeImagePosition: boolean;
  changeOverlayTextPosition: boolean;
  editOverlayText: boolean;
  showOverlayTextColorPicker: boolean;
  showOverlayTextBackgroundColorPicker: boolean;
  getContainerStyle: () => React.CSSProperties;
  handleOverlayColorPickerChange: (id: string, color: any ) => void;
  handleOverlayTextInput: (id: string, overlayText: string) => void;
  handlePositionAlignment: (position: EditorPositionTypeEnum) => void;
  handleDisplay: (displayValue: boolean) => void;
  handleUpdatingImageBlockData: (id: string, partialFileBlockUpdateData: Partial<IFileUploadBlock>) => void;
  handleDeletingImageBlock: (id: string, parentId: string) => void;
  handleContextMenu: (event: React.MouseEvent<Element, MouseEvent>) => void;
  handleCloseContextMenu: () => void;
  handleChangeImagePosition: ( contextMenuItem: boolean ) => void;
  handleChangeOverlayTextPosition: ( contextMenuItem: boolean ) => void;
  handleEnableEditOverlayText: ( contextMenuItem: boolean ) => void;
  handleShowOverlayTextColorPicker: ( contextMenuItem: boolean ) => void;
  handleShowOverlayTextBackgroundColorPicker: ( contextMenuItem: boolean ) => void;
  handleContextMenuOnBlur: () => void;
  cursorData?: IMessageData;
};

export type UseImageBlockComponentProps = {
    src?: string;
    alt?: string;
    initialWidth?: string;
    alignment?: EditorPositionTypeEnum;
    clickData?: IMessageData;
    selectionData?: IMessageData;
    useFileUploadReturnProps?: useFileUploadReturnProps
};

export type ImageContextMenu = { mouseX: number; mouseY: number; } | null;
