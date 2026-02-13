import type { IFileUploadBlock, IMessageData } from "../../../../types";


export type FileBlockProps = {
  block: IFileUploadBlock;
  index: number;
  clickData: IMessageData | undefined,
  onMouseDown?: (mouseEvent: React.MouseEvent<HTMLElement>) => void;
  onMouseUp?: () => void;
};