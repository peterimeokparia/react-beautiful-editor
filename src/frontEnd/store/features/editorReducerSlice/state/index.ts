import type { 
  EditorBlockState, IImageBlock, 
  ITableBlock, IVideoBlock, 
  IChartBlock,
  IParagraphBlock,
  IMultipleChoiceParagraphBlock
} from "../../../../../types";

import { EditorBlockTypeEnum, EditorPositionTypeEnum } from "../../../../../enums";

export const image: IImageBlock = {
  parentId: '1',
  childId: '1',
  id: '1',
  tag: EditorBlockTypeEnum.image,
  src: 'some source',
  alt: 'alt tag',
  caption: 'image content',
  position: EditorPositionTypeEnum.left
};

export const video: IVideoBlock = {
  ...image,
  src: 'some video source',
  caption: 'some video caption'
};

export const table: ITableBlock = {
  parentId: '1T',
  id: '1',
  tag: EditorBlockTypeEnum.table,
  files: [image],
  position: EditorPositionTypeEnum.left
};

export const chart: IChartBlock = {
  parentId: '1C',
  id: '1',
  tag: EditorBlockTypeEnum.chart,
  position: EditorPositionTypeEnum.left
};

export const imageFileBlock: IImageBlock = {
  id: '1I',
  parentId: '1',
  tag: EditorBlockTypeEnum.image,  
  childId: '1',
  src: 'some source',
  alt: 'alt tag',
  caption: 'videoFileBlock content',
  position: EditorPositionTypeEnum.left
};

export const videoFileBlock: IImageBlock = {
  id: '1V',
  parentId: '1',
  tag: EditorBlockTypeEnum.video,
  childId: '1',
  src: 'some source',
  alt: 'alt tag',
  caption: 'videoFileBlock content',
  position: EditorPositionTypeEnum.left
};

export const children: string[] = ['1I', '1V'];
 
const paragraphBlock: IParagraphBlock = {
  id: '001',
  content: '',
  tag: EditorBlockTypeEnum.paragraph,
  children,
};

const multipleChoiceParagraphBlock: IMultipleChoiceParagraphBlock = {
    id: '2',
    questionId: '1',
    content: '...',
    children,
    tag: EditorBlockTypeEnum.multipleChoiceParagraph,
    choices: [{
      id: 'option1',
      questionId: '1',
      tag: EditorBlockTypeEnum.multipleChoiceOption,
      content: '...',
      isChecked: false,
      isCorrect: false,
      children
    }] 
};

export const initialState: EditorBlockState = {
  editorBlock: paragraphBlock, 
  editorBlocks: [ {...paragraphBlock, id: '1'}, multipleChoiceParagraphBlock ],
  onLoading: false,
  onError: null
};
  


 