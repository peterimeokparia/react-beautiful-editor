// import type { EditorBlockState } from "../../../../../types";

// export const initialState: EditorBlockState = {
//   editorBlock: {
//     id: '1',
//     content: '',
//     tag: 'p'
//   }, 
//   editorBlocks: [{
//     id: '1',
//     questionId: '1',
//     question: '...',
//     choices: [{
//       id: 'option1',
//       questionId: '1',
//       content: '...',
//       isCorrect: false
//     }],
//     tag: 'multipleChoiceParagraph'
//   },
//   {
//     id: '2',
//     content: '',
//     tag: 'p'
//   }
// ], 
//   onLoading: false,
//   onError: null
// };

// export interface MultipleChoiceParagraphBlock extends EditorBlock {
//   tag: BlockType;
//   questionId: string;
//   question: string;
//   choices: MultipleChoice[];
// };

// export interface MultipleChoice  {
//   id: string | any; // change this 
//   questionId: string;
//   content: string;
//   isCorrect: boolean;
// };