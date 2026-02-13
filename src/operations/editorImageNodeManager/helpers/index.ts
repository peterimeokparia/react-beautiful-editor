import type { IMessageData } from "../../../types";
import { WsMessageEnum } from "../../../enums";
import type EditorCursorPositionManager from "../../editorCursorPositionManager";

export function handleImageCb(imageUrl: string, handler: EditorCursorPositionManager, socket: WebSocket) {
  try {
       console.log('handler',handler, handler?.focusedElement)
      if (!imageUrl) throw Error('Image not created!')
      if (!handler?.focusedElement) throw Error(`Error: handleInsertingImage focusedElement not defined.`);
      if (!handler?.cursorPosition) throw Error(`Error: handleInsertingImage cursorPosition not defined.`);
        
      const imageData: IMessageData = {
        messageId: WsMessageEnum.ImageUpload,
        srcUrl: imageUrl,
        height: 100,
        width: 100,
        offSet: handler!.cursorPosition?.caretOffset!,
        node: handler!.focusedElement!.id
      };

      socket.send(JSON.stringify(imageData));
  } catch (error: any) {
    console.log('Error: handleImageCb', error)
  }
}
