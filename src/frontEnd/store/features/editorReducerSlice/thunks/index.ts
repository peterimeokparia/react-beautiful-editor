import type { IEditorBlock } from "../../../../../types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { getById, remove } from "../../../../api";
import { postData, putData } from "../../../../api/helpers";

export const fetchEditorBlockByBlockId = createAsyncThunk(
    'editorBlock/fetchById',
    async ( id: string ) => {
        const response = await getById(`/api/v1/editorBlock/block?id=${id}`);
        return response;
    }
);

export const postEditorBlock = createAsyncThunk(
    'editorBlock/post',
    async ( editorBlock: IEditorBlock ) => {
        const response = await postData('/api/v1/editorBlock/block', editorBlock);
        return response;
    }
);

export const putEditorBlockByBlockId = createAsyncThunk(
    'editorBlock/putById',
    async ( editorBlock: IEditorBlock ) => {
        const response = await putData('/api/v1/editorBlock/block', editorBlock);
        return response;
    }
);

export const deleteEditorBlockByBlockId = createAsyncThunk(
    'editorBlock/deleteById',
    async ( editorBlock: IEditorBlock ) => {
        const response = await remove(editorBlock, '/api/v1/editorBlock/block');
        return response;
    }
);
