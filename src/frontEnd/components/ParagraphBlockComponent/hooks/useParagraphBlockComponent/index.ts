import React, { useCallback, useRef } from "react";
import type { BlockType, EditorBlockState } from "../../../../../types";
import type { useParagraphBlockComponentProps } from "../..";
import { addBlock, deleteBlock, editorBlockSelector, updateBlockHtml } from "../../../../store/features/editorReducerSlice";
import { initializeParagraphBlocks } from "../../../EditorComponent/helpers/paragraphBlock";
import { EditorActionEnum, KeyBoardEventEnum } from "../../../../../enums";
import { useAppDispatch, useAppSelector } from "../../../../store";

export const useParagraphBlockComponent = ({ editorOperations}: useParagraphBlockComponentProps) => {
    const blocks = (useAppSelector( editorBlockSelector ) as unknown as EditorBlockState)
    const editorRef = useRef<HTMLParagraphElement | null> ( null );

    const dispatch = useAppDispatch();
    // Add logic to handle key events (e.g., Enter key to add a new block) and a slash command menu
    // You would implement a menu component and display it when a user types '/'
    const handleKeyboardDownEvent = useCallback((event: React.KeyboardEvent<HTMLElement>, index: number, tag: BlockType) => {
        editorOperations?.keyboardEventListener?.handleKeyboardEvent(event);
        if (event.key === KeyBoardEventEnum.EnterKey) {
            const newBlock = initializeParagraphBlocks(tag);
            dispatch( addBlock({ type: EditorActionEnum.AddBlock, index, block: newBlock  }) );
        }
    }, []);
  
    const handleEditorBlockHtmlChange = useCallback(( id: string, questionId: string, html: string ) => {
        dispatch( updateBlockHtml( { type: EditorActionEnum.UpdateBlockHtml, id, questionId, html  } ) );
    }, []);

    const handleClick = useCallback((e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => {
        editorOperations?.mouseEventListener.handleClickEvent(e);
    }, []);

    const handleMouseUp = useCallback((e: React.MouseEvent<HTMLParagraphElement, MouseEvent>) => {
        editorOperations?.decoratorManagerListener.handleSelection(e);
    }, []);

    const deleteBlockNode = useCallback((id: string) => {
        dispatch( deleteBlock( { type: 'DELETE_BLOCK', id  } ));
    }, []);

    return {
        blocks,
        editorRef,
        handleKeyboardDownEvent,
        handleEditorBlockHtmlChange,
        handleClick,
        handleMouseUp,
        deleteBlockNode
    };
};

// onBlur={(e) => handleChange(e?.currentTarget?.textContent || '')} remove