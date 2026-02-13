import type { BlockType, IMultipleChoice } from "../../../../../../types";

export type EditorMultipleChoiceActionAddOptionBlock = { 
    type: 'ADD_MULTIPLE_CHOICE_OPTION_BLOCK'; 
    id: string, 
    questionId: string,
    index: number,
    tag: BlockType, 
    choice: IMultipleChoice
}; 

export type EditorMultipleChoiceActionUpdateOptionBlockHtml = { 
    type: 'UPDATE_MULTIPLE_CHOICE_OPTION_BLOCK_HTML'; 
    id: string, 
    questionId: string, 
    html: string 
};

export type EditorMultipleChoiceActionUpdateBlock = { 
    type: 'UPDATE_BLOCK_MULTIPLE_CHOICE'; 
    id: string, 
    questionId: string,
    choice: IMultipleChoice  
};

export type EditorMultipleChoiceActionDeleteOptionBlock = { 
    type: 'DELETE_MULTIPLE_CHOICE_OPTION_BLOCK'; 
    id: string, 
    questionId: string 
};
