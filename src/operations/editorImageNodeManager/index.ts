import type { ICursorPosition, IMessageData, INewNodeElement } from "../../types";
import type EditorCursorPositionManager from "../editorCursorPositionManager";
import { WsMessageEnum } from "../../enums";
import EditorNodeManager from "../editorNodeManager";


export default class EditorImageNodeManager extends EditorNodeManager {
  private cursorPosition: EditorCursorPositionManager; 
  constructor(editorCursorPositionManager: EditorCursorPositionManager) {
    super(editorCursorPositionManager);
    this.cursorPosition = editorCursorPositionManager
  }

  public handleImage(editor: HTMLElement, field: Element|null, handler: EditorImageNodeManager, handleImageCb:( imageUrl: string, handler: EditorImageNodeManager, socket: WebSocket ) => void, socket: WebSocket) {
    if ( field ){
      this.cursorPosition.cursorCaret.handleCursorPositionListeners(editor);
      field.addEventListener('change', e => handleImageCb(this.handleImageFileUpload(e, field), handler, socket));
    }  
  }

  private handleImageFileUpload<T extends { [ key:string]:  any }>(e: Event, selectedElement?: T) {
    try {
        let files: FileList | undefined  = (e.target as HTMLInputElement).files!;
        let file: File | undefined = files[0];

        if ( !file?.type.match('image.*') ) { throw Error(`handleImageFileUpload: Wrong file type: Only image files accepted.`) }
      
        let imageUrl = URL.createObjectURL(file);
        if (!imageUrl) throw Error('handleImageFileUpload: Image Url not generated');

        file = undefined, files = undefined;

        let fileInput = selectedElement as unknown as HTMLInputElement;
        if (fileInput?.value) { fileInput.value = ""; }
        
        return imageUrl;
    } catch (error) {
      console.log('handleImage: Error', error)
      throw error;
    }
  }

  public handleWsMessage(editor: HTMLElement, message: IMessageData,  newNodeElement?: INewNodeElement, cb?:( node:HTMLImageElement ) => { node: HTMLImageElement, updateNode: boolean } | undefined) {
    try {
        if ( !message ) throw Error('handleWsMessage: could not pass Json string data');
        if ( newNodeElement && cb ) {
          this.generateServerImageNode(editor, message, newNodeElement, cb);
        }
    } catch (error) {
      console.log('handleWsMessage', error);
      throw error;
    }
  }

  private generateServerImageNode(editor: HTMLElement, message: IMessageData, newNodeElement: INewNodeElement, cb?:( node:HTMLImageElement ) => { node: HTMLImageElement, updateNode: boolean } | undefined) {
    try {
        if ( !message ) throw Error('generateServerImageNode: could not pass Json string data');      
        if ( message.messageId !== WsMessageEnum.ImageUpload ) return;
        
        const imageNode = this.createImageNode(newNodeElement, message.srcUrl!, cb);
        if ( !imageNode ) throw Error('generateServerImageNode: imageNode not created!');
        
        imageNode.onload = (_event: Event) => {
          this.generateImageOnLoadEvent(editor, imageNode,  message);
        }
    } catch (error: any) {
      console.log('Error: generateServerParagraphNode', error)
    }
  }

  private generateImageOnLoadEvent(editor: HTMLElement, imageNode: HTMLImageElement, data: IMessageData) {
    try {
      let cursorPositionData = [] as ICursorPosition[];

      // refactor moved logic here to cursor
      const focusedNode = document.getElementById(data?.node as string);
      if (!focusedNode) throw Error('generateImageOnLoadEvent: focusedNode not set');
      this.cursorPosition.cursorSelection.focusedElement = focusedNode;

      const range = window.getSelection()?.getRangeAt(0);
      if ( !range ) throw Error('generateImageOnLoadEvent: range not set');

      this._handleSpanNode(focusedNode, range, data, cursorPositionData);
      this._handleParagraphNode(focusedNode, range, data, cursorPositionData);

      if ((cursorPositionData.length === 0)) return;
      this.cursorPosition.cursorCaret.cursorPosition = cursorPositionData[0];

      // this.handleEditorListeners(editor); // keep don't remove yet!
      this.handleInsertingImageNode(imageNode);

      cursorPositionData = [];
    } catch (error) {
      console.log('generateImageOnLoadEvent: Error:', error)
    }
  }

  //refactor moved to cursor
  private _handleParagraphNode(focusedNode: HTMLElement | null, range: Range | undefined, data: IMessageData, cursorPositionData: ICursorPosition[]){
    try {
      if (focusedNode === null || focusedNode === undefined) return;
      if (focusedNode?.nodeName === 'SPAN') return;

      if (range && focusedNode.firstChild?.nodeName === 'SPAN' && focusedNode?.firstChild?.firstChild && focusedNode.firstChild?.firstChild?.textContent !== "") {
        cursorPositionData.splice(0, 0, {
          caretOffset: (data?.offSet! > focusedNode.firstChild?.textContent?.length! ? focusedNode.firstChild?.textContent : data?.offSet   ) as number,
          node: focusedNode?.firstChild?.firstChild
        });
      } 

      if (range && focusedNode.firstChild?.nodeName === '#text') {
        cursorPositionData.splice(0, 0, {
          caretOffset: (data?.offSet! > focusedNode.firstChild?.textContent?.length! ? focusedNode.firstChild?.textContent : data?.offSet   ) as number,
          node: focusedNode?.firstChild
        });
      } 
    } catch (error) {
      throw error;
    }
  }
  
  //refactor moved to cursor
  private _handleSpanNode(focusedNode: HTMLElement | null, range: Range | undefined, data: IMessageData,  cursorPositionData: ICursorPosition[]) {
    try {
      if (focusedNode === null || focusedNode === undefined) return;
      if (focusedNode?.nodeName === 'P') return;
        if (range && focusedNode.firstChild && focusedNode.firstChild?.textContent !== "") {
          cursorPositionData.splice(0, 0, {
            caretOffset: (data?.offSet! > focusedNode.firstChild?.textContent?.length! ? focusedNode.firstChild?.textContent : data?.offSet ) as number,
            node: focusedNode.firstChild
          });
        }
    } catch (error) {
      throw error; 
    }
  } 

  private handleInsertingImageNode(newElement: HTMLElement) {
    this.insertingNode(newElement);
    this.handleAfterImageUploadCursorPositioning(newElement);
    //this.handleFocusInNodeElement(this.handleAfterImageUploadCursorPositioning(newElement), startOffset, endOffset);
  }

  private handleAfterImageUploadCursorPositioning(newElement: HTMLElement) {
    if ( !newElement ) return;
    if ( !newElement?.parentElement ) return;
      // const spanId = uuidv4();
      const spanId = crypto.randomUUID();
      const spanNode = document.createElement('span');
      spanNode.id = spanId;
      newElement.parentElement.insertAdjacentElement('beforeend', spanNode);    
    }
  }
