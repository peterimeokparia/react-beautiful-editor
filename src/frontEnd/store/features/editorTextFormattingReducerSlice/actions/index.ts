import type { FormattingType } from "../../../../../types";

export type EditorActionLoadSelectionData = { type: 'LOAD_SELECTION_DATA'; selectionData: string  };
export type EditorActionAddFormatting = { type: 'ADD_FORMATTING'; formattingData: { type: FormattingType  }  };
export type EditorActionRemoveFormatting = { type: 'REMOVE_FORMATTING'; formattingData: { type: FormattingType }  };


export type DispatchType = (
    args: EditorActionLoadSelectionData | 
    EditorActionAddFormatting |
    EditorActionRemoveFormatting 
) => ( 
    EditorActionLoadSelectionData |
    EditorActionAddFormatting | 
    EditorActionRemoveFormatting 
);