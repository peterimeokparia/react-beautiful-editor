import type { UUID } from "crypto";
import type { ContainerNodeEnum, WsMessageEnum, EditOperationElementTypeEnum, EditOperationEnum, ConnectionSanityCheckEnum } from "../enums";
import type EditorCursorPositionManager from "../operations/editorCursorPositionManager";
import type EditorCustomTextNodeManager from "../operations/editorCustomTextNodeManager";
import type EditorImageNodeManager from "../operations/editorImageNodeManager";
import type EditorParagraphNodeManager from "../operations/editorParagraphNodeManager";
import type EditorSelectionNodeDecoratorManager from "../operations/editorSelectionNodeDecoratorManager";
import type EditorWebSocketManager from "../operations/editorWebSocketManager";
import type { Globals } from "csstype";

export interface NodeFound {
  containerNode: Node; 
  containerTextToFind: string; 
  containerEnumToFind: ContainerNodeEnum
};

export interface ICursorPosition {
  node: Node |  null;
  caretOffset: number;
  caretPositionMovementSourceTruth?: number;
};

export interface INewNodeElement {
  elementName: string; 
  attributes: { [ key:string]:  any }[];
};

export type NonReadonlyKeys<K> = {
 [P in keyof K]-?: ifEquals<
  { [Q in P]: K[P]},
  { -readonly [Q in P]: K[P]}, P>;
} [keyof K];

type ifEquals<X, Y, T = true, F = false > = 
(<G> () => G extends X ? 1 : 2) extends
(<G> () => G extends Y ? 1 : 2) ? T : F;

export type EditorHandlers =
| EditorParagraphNodeManager
| EditorImageNodeManager
| EditorCustomTextNodeManager;

export interface IRangeNodeItem {
  startContainer?: Node,
  endContainer?: Node,
  tempStartOffSet?: number,
  tempEndOffSet?: number,
  startOffSet?: number,
  endOffSet?: number,
  node?: Node, 
  parentNode?: string,
  parentNodeId?: string,
  classList?: DOMTokenList | null, 
  nodeContent?: string 
}

export interface IContainerNodeData {
  containerNodeText?: string | null | undefined;
  nodeToUseNodeNextSibId?: string | null | undefined;
  nodeToUseNodePrevSibId?: string | null | undefined;
  nodeToUseNodeNextSibName?: string | null | undefined;
  nodeToUseNodePrevSibName?: string | null | undefined;
  nodeToUseNodeNextSibTextContent?: string | null | undefined;
  nodeToUseNodePrevSibTextContent?: string | null | undefined;
  nodeToUseNodeParentElementNextSibTextContent?: string | null | undefined;
  nodeToUseNodeParentElementPrevSibTextContent?: string | null | undefined;
  newParentNodeId?: string | null | undefined;
  currentNodeText?: string | null | undefined;  
  currentNodeRangeStartContainerText?: string | null | undefined;
  currentNodeRangeEndContainerText?: string | null | undefined;
  currentNodeRangeStartOffset?: number | undefined;
  currentNodeRangeStartEndOffset?: number | undefined;
}

export interface ISelectionNodeInfo {
  nodeToUse?: Node | undefined;
  key?: string | null | undefined;
  indexId?: number | undefined;
  startOffSet?: number | undefined;
  endOffSet?: number | undefined;
  offSetResult?: { startOffSet: number, endOffSet: number }
  indexOfCurrentNodeContainer?: number | undefined;
  indexOfStartContainer?: number | undefined;
  indexOfEndContainer?: number | undefined;
  nodeToUseText?: string | null | undefined;
  selectionText?: string | null | undefined;
  selectionAnchorNodeId?: string | null | undefined;
  selectionFocusNodeId?: string | null | undefined;
  startContainerNodeText?: string | undefined;
  endContainerNodeText?: string | undefined;
  id?: string | null | undefined;
  containerNodeText?: string | null | undefined;
  nodeToUseNodeNextSibId?: string | null | undefined;
  nodeToUseNodePrevSibId?: string | null | undefined;
  nodeToUseNodeNextSibName?: string | null | undefined;
  nodeToUseNodePrevSibName?: string | null | undefined;
  nodeToUseNodeNextSibTextContent?: string | null | undefined;
  nodeToUseNodePrevSibTextContent?: string | null | undefined;
  nodeToUseNodeParentElementNextSibTextContent?: string | null | undefined;
  nodeToUseNodeParentElementPrevSibTextContent?: string | null | undefined;
  newParentNodeId?: string | null | undefined;
  currentNodeText?: string | null | undefined;  
  currentNodeRangeStartContainerText?: string | null | undefined;
  currentNodeRangeEndContainerText?: string | null | undefined;
  currentNodeRangeStartOffset?: number | undefined;
  currentNodeRangeStartEndOffset?: number | undefined;
  containerNodeData?: IContainerNodeData; 
  anchorNodeIndex?: number;
  focusNodeIndex?: number;
  siblingInformation?: { numberOfSiblings: number, indexOfSelectedSibling: number },
  currentNode?: Node  | null | undefined;
};

export interface IMessageDataMultipleChoiceSelectionProps {
  author: string;
  groupId: string;
  groupName: string;
  paragraphNodeId: string;
  multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: string;
  multipleChoiceSelectionControlButtonGroupCollection: IMultipleChoiceSelectionControlButton[];
  button: {
    id: string | undefined,
    selectionControlButtonGroupContainerId: string | undefined, 
    selectionControlButtonOptionNodeElementId: string | undefined;
    selectionControlButtonOptionValue: string | undefined;
    selectionControlButtonGroupClassName: string | undefined;
  }
};

export interface IMessageDataMultipleChoiceRadioButtonProps {
  author: string;
  groupId: string;
  groupName: string;
  paragraphNodeId: string;
  multipleChoiceParagraphNodeSelectionControlButtonGroupContainerId: string;
  multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: string;
  multipleChoiceSelectionControlButtonGroupClassName: string;
  multipleChoiceSelectionControlButtonGroupCollection: IMultipleChoiceSelectionControlButton[];
  button: {
    id: string | undefined,
    selectionControlButtonGroupContainerId: string | undefined, 
    selectionControlButtonOptionNodeElementId: string | undefined;
    selectionControlButtonOptionValue: string | undefined;
  }
};

export interface IMessageDataMultipleChoiceCheckBoxProps {
  author: string;
  groupId: string;
  groupName: string;
  paragraphNodeId: string;
  multipleChoiceParagraphNodeSelectionControlButtonGroupContainerId: string;
  multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: string;
  multipleChoiceSelectionControlButtonGroupClassName: string;
  multipleChoiceSelectionControlButtonGroupCollection: IMultipleChoiceSelectionControlButton[];
  button: {
    id: string | undefined,
    selectionControlButtonGroupContainerId: string | undefined, 
    selectionControlButtonOptionNodeElementId: string | undefined;
    selectionControlButtonOptionValue: string | undefined;
  }
};

export interface IMessageDataMultipleChoiceParagraphNodeProps {
  author: string;
  groupId: string;
  groupName: string;
  paragraphNodeId: string;
  selectionControl?: IMessageDataMultipleChoiceSelectionProps; 
  radio?: IMessageDataMultipleChoiceSelectionProps;
  checkBox?: IMessageDataMultipleChoiceSelectionProps
};

export interface IMessageData {
  messageId: WsMessageEnum;
  author?: string; // change to required
  ws?: WebSocket | import('ws').WebSocket;
  url?: string;
  sanityCheckMessage?: ConnectionSanityCheckEnum,
  sanityCheck?: boolean,
  changeControlRequester?: string;
  message?: string;
  data?: any;
  startContainerContent?: string;
  endContainerContent?: string;
  srcUrl?: string;
  height?: number;
  width?: number;
  offSet?: number,
  offSetDistance?: number,
  cursorManagerCursorPositionNode?: HTMLElement | Node | null,
  cursorManagerCursorPositionCaretOffset?: number,
  cursorManagerCursorPositionCaretPositionMovementSourceTruth?: number,
  customCursorPosition?: number,
  customNodeId?: string,
  startOffset?: number,
  endOffset?: number,
  range?: Range,
  selection?: Selection,
  selectionNodeInfoResult?: ISelectionNodeInfo[],
  clonedSelectionRangeFragment?:string,
  selectionRangeNodeItemCollection?: IRangeNodeItem[],
  rangeStartOffSetSameAsContainerNodes?: boolean,
  nodesToStyle?: { node: Node, classListOnNode: DOMTokenList | undefined }[],
  differentParent?: Node[],
  node?: number | string,
  keyPressed?: string,
  focusedNodeId?: string,
  paragraphNode?: HTMLElement | undefined | null,
  paragraphNodeId?: string,
  currentParagraphNodeId?: string,
  prevParagraphNodeId?: string | null,
  elementId?: string,
  spanNodeId?: string,
  prevSiblingNodeId?: string | null,
  selectedValue?: string,
  startContainerText?: string | null,
  endContainerText?: string | null,
  radioButtonGroupId?: string,
  selectButtonGroupId?: string,
  clientX?: number,
  clientY?: number
  anchorOffSet?: number,
  focusOffSet?: number,
  messageDataCollection?: IMessageData[],
  rangesInSelection?: boolean,
  anchorNodeIndex?: number,
  focusNodeIndex?: number,
  anchorNodeId?: string,
  focusNodeId?: string,
  newParentNodeId?: string,
  nodesInSelection?: Node[],
  anchorOffset?: number,
  focusOffset?: number,
  anchorNodeType?: number,
  focusNodeType?: number,
  htmlString?: string,
  command?: FormattingType,
  paragraphCollection?: string[],
  nodeCountToRemove?: number,
  path?: number[],
  cursorManager?: EditorCursorPositionManager,
  serializedSelectionData?: SerializedSelectionType | undefined,
  editorContentEditsTracker?: ICurrentAuthorEditorState,
  multipleChoiceParagraphNodeProps?: IMessageDataMultipleChoiceParagraphNodeProps,  
  payload?:{
    paragraphNodeId: string;
    path: number[];
    isText: boolean;
  }[],
    newSpanId?: {
    path: number[],
    nodeText: string | null;
    spanId: string;
  }[],
};

export type focusedNode = { focusedElement: HTMLElement; cursorPosition: ICursorPosition };

export interface ContextMenuEvent extends React.MouseEvent<HTMLDivElement, MouseEvent> {};

export interface IUndoRedo {
  type: WsMessageEnum;
  paragraphNodeId: string;
  content: (string | HTMLElement | Element | object)[]
};

export interface NodeFound {
  containerNode: Node; 
  containerTextToFind: string; 
  containerEnumToFind: ContainerNodeEnum
};

export class RangeNodeItem {
  nodeItemCollection: IRangeNodeItem[] = [];
}

export interface ISelectionNodeList {
  node: Node;
  selectedText: string;
  startContainerNodeText: string;
  endContainerNodeText: string;
  indexOfCurrentNodeContainer: number;
  startOffSet: number;
  endOffSet: number;
  newParentNodeId?: string | null | undefined;
};

export interface ISelectionResult {
  key: string;
  currentNode: Node 
  startOffSet: number;
  endOffSet: number;
  currentNodeText?: string;
  startContainerNodeText?: string;
  endContainerNodeText?: string;
  indexOfCurrentNodeContainer?: number;
  currentNodeIndex?: number;
};

export type SelectionResult =  {
  anchorNodeIndex: number, 
  focusNodeIndex: number, 
  currentNodeIndex: number, 
  key: string, 
  currentNode: Node, 
  range: Range, 
  startOffSet?: number, 
  endOffSet?: number, 
  offSetResult?: { startOffSet: number, endOffSet: number }
  case?: boolean 
};

export type NodeInfoParam = {
  range: Range, 
  currentNode: Node, 
  paragraphNodeId: string,
  nodeList: NodeList, 
  selection: Selection, 
  currentNodeIndex: number, 
  anchorNodeIndex: number, 
  focusNodeIndex: number,
  nodeInfo?: ISelectionNodeInfo[],
  anchorOffset?: number,
  focusOffset ?: number,
  isMultiParagraphNodeSelection?: boolean
  tempRange?: Range,
  treewalkerIndex: number | undefined
};

export interface IEditDiff {
  count: number,
  added: boolean,
  removed: boolean,
  value: string
}

export interface IEdits {
  author: string;
  type: EditOperationElementTypeEnum;
  initialTextContent: string;
  paragraphId: string;
  editDiff: IEditDiff[], 
  startOffset: number;
  endOffset: number;
};

export interface ICurrentAuthorEditorState {
  author: string;
  paragraphId: string;
  edits: IEdits[];
  timeStamp: number;
  sessionStorageKey: string
  // client edits html changes: tables, images, forms etc
};
// ...existing code...

export type SerializedSelectionType = {
  startPath?: number[] | undefined;
  startOffset: number;
  endPath?: number[] | undefined;
  endOffset: number;
  range?: Range | undefined;
} | undefined; 

export type SelectionOffset =  { 
  selectionText: string, 
  selectionLength: number, 
  anchorOffset: number, 
  focusOffset: number 
};

export type MutationObserverConfig = {
  attributes: boolean, // Watch for attribute changes
  childList: boolean, // Watch for changes to the children of the target node
  subtree: boolean, // Watch for changes in the entire subtree
  characterData: boolean, // Watch for changes to the text content
  characterDataOldValue: boolean // Include the old value of tex
};

export type MutationObserChangeLog = (
  node: Node | HTMLElement, 
  description: string, 
  value: { oldValue?: string | null, newValue?: string | null, nodeData?: string | null, change?: boolean}) => void;

export interface IReplyComments {
    id: string | undefined,
    paragraphId: string;
    commentParentId: string | undefined;
    commentId: string;
    commentBy: string;
    commentDateTime: string | Date | number;
    date: string | Date | number;
};

export type ReplyCommentsHooks = {
    paragraphId: string;
    comment: IReplyComments,
    comments: IReplyComments[]
};

export interface IClientConnectionSession {
  author: string;
  url: string;
};

export type TextEditProps = Pick <
  IEdits, 
  'author'| 
  'type' |
  'initialTextContent' |
  'paragraphId' |
  'startOffset' |
  'endOffset'
>;

export type SelectionProps = {
     author: string;
     command: string,
     paragraphNodeId: string; 
     paragraphCollection: string[];  
     cursorManager: EditorCursorPositionManager, 
     serializedSelectionData: SerializedSelectionType
};
 
export  type EditorSelectionData = {
     startPath: number[];
     startOffset: number;
     endPath: number[];
     endOffset: number;
 };
 
export type DecoratorHandlerProps = {
    isMultiParagraphSelection: boolean,  
    anchorNode: Node | HTMLElement | null, 
    editorSelectionData: EditorSelectionData,     
    lastParagraphNodeInCollection: number ,
    paragraphCollection: string[], 
    cursorManager: EditorCursorPositionManager, 
    paragraphNodeManager: EditorParagraphNodeManager, 
    // webSocketMgr: EditorWebSocketManager,
    author: string,
    // editor: HTMLElement,
    buildSelectionMessageData: any,
    nodeManager: EditorSelectionNodeDecoratorManager
 };

export interface IMultipleChoiceSelectionControlButton {
  id: string | undefined;
  groupId: string | undefined;
  groupName: string | undefined;
  selectionControlButtonGroupContainerId: string | undefined;
  selectionControlButtonOptionValue: string | undefined;
  selectionControlButtonOptionNodeElementId: string | undefined;
};

export interface IMultipleChoiceSelectButton {
  id: string;
  selectButtonGroupId: string;
  selectButtonGroupName: string;
  selectButtonGroupContainerId: string;
  selectButtonOptionValue: string;
  selectButtonOptionNodeElementId: string;
};

export interface IMultipleChoiceSelectButtonGroup {
  author: string;
  selectButtonGroupId: string;
  selectButtonGroupName: string;
  multipleChoiceSelectButton: IMultipleChoiceSelectButton[];
};

export type BlockType = 'p' | 'h1' | 'h2' | 'blockquote' | 'ul' | 'ol' 
| 'multipleChoiceParagraph' | 'multipleChoiceOption' | 'image' | 'video' | 'table' | 'chart' | 'document' | 'file' 
| 'audio' | 'default' | 'pdf' | 'text';

export type FormattingType = 'highlight' | 'underline' | 'italic' | 'bold';

export type EditorObjectPosition = 'left' | 'center' | 'right' | 'none';

export type Float = Globals | "inline-end" | "inline-start" | "left" | "none" | "right";

export type OverlayPosition = 'top' | 'bottom' | 'middle';

export interface IFileUploadBlock extends IBaseBlock {
  parentId: string,
  childId: string,
  src: string;
  alt: string;
  position: Float | string;
  caption?: string;
  overlayText?: string;
  showHideOverlayText?: boolean;
  overlayTextColor?: string;
  overlayTextBackgroundColor?: string;
  showHideOverlayTextBackground?: string;
  overlayTextPosition?: OverlayPosition;
  date?: string | Date;
  file?: File;
  progress?: number
};

export interface IImageBlock extends IFileUploadBlock {};

export interface IDocumentBlock extends IFileUploadBlock {};

export interface IVideoBlock extends IFileUploadBlock {};

export interface ITableBlock {
  parentId: string,
  id: string;
  tag: BlockType;
  position: EditorObjectPosition;
  files: IFileUploadBlock[];
  // header;
  // row; EditorBlockChildren
  // footer;
};

export interface IChartBlock extends IBaseBlock {
  parentId: string,
  position: EditorObjectPosition;
  // header;
  // row; EditorBlockChildren
  // footer;
};

export interface IFileBlock {
  id: string;
  parentId: string;
  tag: BlockType; 
  files: IFileUploadBlock[];
  questionId?: string;
  content?: string;
  index?: number; 
};

export interface IBaseBlock {
  id: string;
  tag: BlockType;
};

export interface IEditorBlock extends IBaseBlock {
  children: string[];
  questionId?: string;
  content?: string;
  index?: number;
};

export interface IParagraphBlock extends IEditorBlock {};

export interface IMultipleChoiceParagraphBlock extends IEditorBlock {
  questionId: string;
  choices: IMultipleChoice[];
};

export interface IMultipleChoice  {
  id: string | UUID | any; // change this 
  tag: BlockType,
  questionId: string;
  content: string;
  isChecked: boolean;
  isCorrect: boolean;
  children: string[];
};

export type EditorBlockType = IEditorBlock | IParagraphBlock | IMultipleChoiceParagraphBlock | IImageBlock
| IVideoBlock | ITableBlock | IChartBlock;

export type EditorBlockState = {
  editorBlock: EditorBlockType,
  editorBlocks: EditorBlockType[],
  onLoading: boolean,
  onError: any 
};

export interface IFormat {
  tag: FormattingType
};

export interface ISelectionData {
  messageId: WsMessageEnum; 
  author: string; 
  command: FormattingType;
  paragraphNodeId: string;
  paragraphCollection: string[];
  newSpanId: { path: number[]; nodeText: string | null; spanId: string; }[]
  startOffset: number;
  endOffset: number;
  serializedSelectionData: SerializedSelectionType; 
  cursorManager: EditorCursorPositionManager;
};

// export interface ISelectionData {
//   serializedSelectionData?: SerializedSelectionType | undefined,
// };

