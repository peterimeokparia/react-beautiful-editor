export const NodeTypeEnum = {
  AnchorNode: 0,
  FocusNode: 1,
  Other: 2
} as const;

export type NodeTypeEnum = typeof NodeTypeEnum[keyof typeof NodeTypeEnum];

export const WsMessageEnum = {
    Connection: 0,
    ConnectionSanityCheck: 1,
    ChangeConnectionRequest: 2,
    UpdateCursorPositionOnChangeRequestApproval: 3,
    ApproveChangeControl: 4,
    DeniedChangeControl: 5,
    ImageUpload: 6,
    AddParagraphNode: 7,
    RemoveParagraphNode: 8,
    BackspaceCursorMovement: 9,
    MouseClickCursorMovement: 10,
    SelectionMouseClickCursorControl: 11,
    WindowReload: 12,
    ContentInput: 13,
    Selection: 14,
    End: 15,
    DecoratorNodeMovement: 16,
    CursorPosition: 17,
    CursorEditorState: 18,
    AddNewMultipleChoiceParagraphNode: 19,
    AddNewMultipleChoiceRadioButtonGroup: 20,
    AddNewMultipleChoiceSelectButtonGroup: 21
} as const;

export type WsMessageEnum = typeof WsMessageEnum[keyof typeof WsMessageEnum];

export const KeyBoardEventEnum = {
    KeyDownEvent: 'keydown',
    KeyUpEvent: 'keyup',
    EnterKey: 'Enter',
    NumberPadEnterKey: 'NumpadEnter',
    BackspaceKey: 'Backspace'
} as const;

export type KeyBoardEventEnum = typeof KeyBoardEventEnum[keyof typeof KeyBoardEventEnum];

// delete later
export const ConnectionSanityCheckEnum = {
    pingMessage: 'PING from server to client!', 
    pongMessage: 'PONG from client to server! Hey Bud!' 
} as const;

export type ConnectionSanityCheckEnum = typeof ConnectionSanityCheckEnum[keyof typeof ConnectionSanityCheckEnum]; 

export const PageEventEnum = {
    LoadEvent: 'load'
} as const;

export type PageEventEnum = typeof PageEventEnum[keyof typeof PageEventEnum];

export const MouseEventEnum = {
    ClickEvent: 'click',
    SelectionChange: 'selectionchange'
} as const;

export type MouseEventEnum = typeof MouseEventEnum[keyof typeof MouseEventEnum];


export const InputEventEnum = {
    InputEvent: 'input'
} as const;

export type InputEventEnum = typeof InputEventEnum[keyof typeof InputEventEnum];

export const EditorDecoratorNodeCommandEnum = {
    HighLight: 'highlight',
    Bold: 'bold-text',
    Italics: 'italic-text'
} as const;  

export type EditorDecoratorNodeCommandEnum = typeof EditorDecoratorNodeCommandEnum[keyof typeof EditorDecoratorNodeCommandEnum];

export const ContainerNodeEnum = {
    StartContainer: 0,
    EndContainer: 1
} as const;

export type ContainerNodeEnum = typeof ContainerNodeEnum[keyof typeof ContainerNodeEnum];

export const EditOperationElementTypeEnum = {
    Text: 0,
    Image: 1,
    LatexKatextText: 2,
    SpanNode: 3,
    ParagraphNode: 4,
    Table: 5,
    Video: 6

} as const;

export type EditOperationElementTypeEnum = typeof EditOperationElementTypeEnum[keyof typeof EditOperationElementTypeEnum];


export const EditOperationEnum = {
    Add: 1,
    Delete: 2,
    Replace: 3
} as const;

export type EditOperationEnum = typeof EditOperationEnum[keyof typeof EditOperationEnum];

export const ResponseStatusEnum = {
    400: { status: 400, response: `Bad Request` },
    500: { status: 500, response: `Internal Server Error` }, 
    Other: { response: `Something went wrong` }
} as const;

export type ResponseStatusEnum = typeof ResponseStatusEnum[keyof typeof ResponseStatusEnum];

export const EditorActionEnum = {
    AddBlock: 'ADD_BLOCK',
    UpdateBlockHtml: 'UPDATE_BLOCK_HTML', 
    UpdateBlockTag: 'UPDATE_BLOCK_TAG',
    DeleteBlock: 'DELETE_BLOCK'
} as const;

export type EditorActionEnum = typeof EditorActionEnum[keyof typeof EditorActionEnum];

export const EditorMultipleChoiceActionEnum = {
    AddChoice: 'ADD_MULTIPLE_CHOICE_OPTION_BLOCK',
    UpdateBlockMultipleChoice: 'UPDATE_BLOCK_MULTIPLE_CHOICE',
    EditorMultipleChoiceActionUpdateOptionBlockHtml: 'UPDATE_MULTIPLE_CHOICE_OPTION_BLOCK_HTML',
    DeleteChoice: 'DELETE_MULTIPLE_CHOICE_OPTION_BLOCK'
} as const;

export type EditorMultipleChoiceActionEnum = typeof EditorMultipleChoiceActionEnum[keyof typeof EditorMultipleChoiceActionEnum];

export const EditorFileUploadActionEnum = {
    AddFile: 'ADD_FILE_BLOCK',
    UpdateFileBlock: 'UPDATE_FILE_BLOCK',
    DeleteFileBlock: 'DELETE_FILE_BLOCK'
} as const;

export type EditorFileUploadActionEnum = typeof EditorFileUploadActionEnum[keyof typeof EditorFileUploadActionEnum];

export const EditorBlockTypeEnum = {
    paragraph: 'p',
    multipleChoiceParagraph: 'multipleChoiceParagraph', 
    multipleChoiceOption: 'multipleChoiceOption',
    header1: 'h1',
    header2: 'h2',
    blockQuote: 'blockquote',
    unOrderList: 'ul',
    orderedList: 'ol',
    image: 'image', 
    video: 'video', 
    table: 'table', 
    chart: 'chart',
    audio: 'audio',
    text: 'text',
    pdf: 'pdf',
    default: 'default'
} as const;

export type EditorBlockTypeEnum = typeof EditorBlockTypeEnum[ keyof typeof EditorBlockTypeEnum ];

export const EditorFormatTypeEnum = {
    highlight: 'highlight',
    underline: 'underline',
    italic: 'italic',
    bold: 'bold',
} as const;

export type EditorFormatTypeEnum = typeof EditorFormatTypeEnum[ keyof typeof EditorFormatTypeEnum ];

export const EditorPositionTypeEnum = {
    left: 'left',
    right: 'right',
    center: 'center',
    none: 'none'
} as const;

export type EditorPositionTypeEnum = typeof EditorPositionTypeEnum[ keyof typeof EditorPositionTypeEnum ];


export const FileMimeTypeEnum = {
    image: 'image/',
    video: 'video/',
    audio: 'audio/',
    pdf: 'application/pdf',
    text: 'text/',
    default: 'default'
} as const;

export type FileMimeTypeEnum = typeof FileMimeTypeEnum[ keyof typeof FileMimeTypeEnum ];


export const KeyBoardEvents = {
    KeyDownEvent: 'keydown',
    KeyUpEvent: 'keyup',
    EnterKey: 'Enter',
    NumberPadEnterKey: 'NumpadEnter',
    BackspaceKey: 'Backspace'
} as const;

export type KeyBoardEvents = typeof KeyBoardEvents[ keyof typeof KeyBoardEvents ];

export const OverlayPositionEnum = {
    Top: 'top',
    Bottom: 'bottom',
    Middle: 'middle'
} as const;

export type OverlayPositionEnum = typeof OverlayPositionEnum[ keyof typeof OverlayPositionEnum ];
