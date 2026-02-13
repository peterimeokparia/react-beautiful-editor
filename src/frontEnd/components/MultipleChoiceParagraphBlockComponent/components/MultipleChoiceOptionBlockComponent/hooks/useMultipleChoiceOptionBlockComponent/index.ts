import { useCallback, useEffect } from "react";
import type { MultipleChoiceBlockProps } from "../../helpers";
import type { EditorBlockState } from "../../../../../../../types";
import { newOption } from "../../helpers";
import { EditorMultipleChoiceActionEnum, EditorBlockTypeEnum } from "../../../../../../../enums";
import { addMultipleChoiceOptionBlock, updateMultipleChoiceOptionBlockHtml, 
    updateMultipleChoiceOptionBlock, deleteMultipleChoiceOptionBlock, editorBlockSelector } from "../../../../../../store/features/editorReducerSlice";
import { useAppSelector, useAppDispatch } from "../../../../../../store";

export const useMultipleChoiceOptionBlockComponent = ({...props}: MultipleChoiceBlockProps) => {
    const blocks = (useAppSelector( editorBlockSelector ) as unknown as EditorBlockState);
            
    const { block } = props;

    useEffect(() => {}, [ blocks, block?.choices ]);

    const dispatch = useAppDispatch();

    const addMultipleChoiceOption = useCallback(( id: string, questionId: string, choiceIndex: number  ) => {
        let choice = newOption( questionId ); 
        dispatch( addMultipleChoiceOptionBlock({  type: EditorMultipleChoiceActionEnum.AddChoice,
            id, questionId, index: (choiceIndex+1), tag: EditorBlockTypeEnum.multipleChoiceParagraph, choice }));
    }, []);

    const handleMultipleChoiceOptionBlockHtmlChange = useCallback(( id: string, questionId: string, html: string ) => {
        dispatch( updateMultipleChoiceOptionBlockHtml({ type: EditorMultipleChoiceActionEnum.EditorMultipleChoiceActionUpdateOptionBlockHtml, 
            id, questionId, html }));
    }, []);

    const handleMultipleChoiceChange = useCallback(( id: string, questionId: string, eventTarget: EventTarget & HTMLInputElement ) => {
        let updateChoice = block?.choices?.find(option => option?.id === id)!;

        updateChoice = { ...updateChoice, isChecked: eventTarget?.checked };

        dispatch( updateMultipleChoiceOptionBlock({ type: EditorMultipleChoiceActionEnum.UpdateBlockMultipleChoice,
            id, questionId, choice: updateChoice
        }));
    }, []);

    const deleteMultipleChoiceOption = useCallback(( id: string, questionId: string ) => {
        dispatch( deleteMultipleChoiceOptionBlock({ type: EditorMultipleChoiceActionEnum.DeleteChoice, 
            id, questionId
        }));
    }, []);


    return {
        addMultipleChoiceOption,
        handleMultipleChoiceOptionBlockHtmlChange,
        handleMultipleChoiceChange,
        deleteMultipleChoiceOption
    };
};


////checked={choice.isChecked} // when pulling from storage we need this <<< keep for later choice options