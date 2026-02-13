import React, { useCallback, useEffect, useState } from "react";
import type { BlockType, EditorBlockState, IParagraphBlock } from "../../../../../types";
import { EditorActionEnum, EditorBlockTypeEnum } from "../../../../../enums";
import { addBlock, editorBlockSelector } from "../../../../store/features/editorReducerSlice";
import { useAppSelector, useAppDispatch } from "../../../../store";
import EditorBlockFactory from "../../../../factory/EditorBlockFactory";

export const useEditorParagraphBlockManagerComponent = () => {
    const dispatch = useAppDispatch();

    const blocks = (useAppSelector( editorBlockSelector ) as unknown as EditorBlockState);

    useEffect(() => {}, [ blocks ]);

    const [newBlockType, setNewBlockType] = useState<BlockType>(EditorBlockTypeEnum.paragraph);

    const addBlockNode = useCallback((index: number, tag: BlockType) => {
        const newBlock = EditorBlockFactory.createBlock({tag}) as unknown as IParagraphBlock;
        dispatch( addBlock({ type: EditorActionEnum.AddBlock, index, block: newBlock  }) );
    }, []);

    const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
     setNewBlockType(e.target.value as BlockType);
    };
    
    return {
        editorBlocks: blocks.editorBlocks,
        newBlockType,
        addBlockNode,
        handleTypeChange
    };
};