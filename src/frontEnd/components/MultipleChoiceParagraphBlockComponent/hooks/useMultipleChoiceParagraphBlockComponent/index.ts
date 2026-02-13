import React, { useCallback, useEffect, useRef } from "react";
import type { IMultipleChoiceBlockProps } from "../../helpers";
import type { BlockType, EditorBlockState, IMultipleChoice, IMultipleChoiceParagraphBlock } from "../../../../../types";
import { addBlock, updateBlockHtml, deleteBlock, addMultipleChoiceOptionBlock, editorBlockSelector } from "../../../../store/features/editorReducerSlice";
import { KeyBoardEventEnum, EditorActionEnum, EditorMultipleChoiceActionEnum, EditorBlockTypeEnum } from "../../../../../enums";
import { useAppSelector, useAppDispatch } from "../../../../store";
import EditorBlockFactory from "../../../../factory/EditorBlockFactory";

export const useMultipleChoiceParagraphBlockComponent = ({...props}: IMultipleChoiceBlockProps) => {
    const blocks = (useAppSelector( editorBlockSelector ) as unknown as EditorBlockState);
            
    const { block } = props;

    const editorRef = useRef<HTMLParagraphElement | null >( null );

    useEffect(() => {
        blocks.editorBlocks.forEach( block => {
            const multiParagraphBlock = (block as unknown as IMultipleChoiceParagraphBlock);
            if (  editorRef.current?.id === block?.id ) {
                editorRef.current?.textContent === multiParagraphBlock.content;
                multiParagraphBlock.choices.forEach(option => {
                    if ( option.questionId === multiParagraphBlock?.id && editorRef.current!.id === option.id ) {
                        editorRef.current?.textContent === option.content;
                    }
                });
            }
        })
    }, [ blocks ]);
   
    useEffect( () => {}, [ blocks, block?.choices ]);

    const dispatch = useAppDispatch();

    const addBlockNode = useCallback((event: React.KeyboardEvent<HTMLElement>, index: number, tag: BlockType) => {
        if (event.key !== KeyBoardEventEnum.EnterKey) return;
        dispatch( addBlock({ type: EditorActionEnum.AddBlock, index, block: EditorBlockFactory.createBlock({tag}) as unknown as IMultipleChoiceParagraphBlock }) );
    }, []);

    const handleEditorBlockHtmlChange = useCallback(( id: string, questionId: string, html: string ) => {
        dispatch( updateBlockHtml( { type: EditorActionEnum.UpdateBlockHtml, id, questionId, html } ) );
    }, []);

    const deleteBlockNode = useCallback((id: string) => {
        dispatch( deleteBlock( { type: EditorActionEnum.DeleteBlock, id } ));
    }, []);

    const addMultipleChoiceOption = useCallback(( id: string, questionId: string, choiceIndex: number ) => {
        let choice = EditorBlockFactory.createBlock({tag:EditorBlockTypeEnum.multipleChoiceOption, questionId}) as unknown as IMultipleChoice;
        dispatch( addMultipleChoiceOptionBlock({ 
            type: EditorMultipleChoiceActionEnum.AddChoice, 
            id, questionId, index: (choiceIndex+1),  tag: EditorBlockTypeEnum.multipleChoiceParagraph, choice
        }));
    }, []);
      
    return {
        editorRef,
        addBlockNode,
        handleEditorBlockHtmlChange,
        deleteBlockNode,
        addMultipleChoiceOption
    };
}