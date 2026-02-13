import type { IImageBlock, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock, IVideoBlock } from "../../../types";
import type { EditorBlockFactoryProps } from "./helpers";
import { EditorBlockTypeEnum, EditorPositionTypeEnum } from "../../../enums";
import { children } from "../../store/features/editorReducerSlice/state";

export default class EditorBlockFactory {

    static createBlock({...props}: EditorBlockFactoryProps) {
        try {
            if (!props) throw Error('props is not defined!');
     
            let newId = crypto.randomUUID();

            switch (props?.tag) {
                case EditorBlockTypeEnum.paragraph:
                    return {
                        id: newId,
                        tag: EditorBlockTypeEnum.paragraph,
                        content: '',
                        children,
                    } as IParagraphBlock;
                case EditorBlockTypeEnum.multipleChoiceParagraph:
                    return {
                        id: newId,
                        questionId: newId,
                        tag: EditorBlockTypeEnum.multipleChoiceParagraph,
                        question: '',
                        children,
                        choices: [],
                    } as IMultipleChoiceParagraphBlock;
                case EditorBlockTypeEnum.multipleChoiceOption:
                    return {
                        id: newId,
                        tag: EditorBlockTypeEnum.multipleChoiceOption,
                        questionId: props?.questionId,
                        content: '', 
                        isChecked: false,
                        isCorrect: false
                      } as IMultipleChoice
                case EditorBlockTypeEnum.image:
                    return {
                        id: newId,
                        tag: EditorBlockTypeEnum.image,
                        parentId: props?.block?.id ?? 'needs-parent-id',
                        childId: props?.block?.id ?? 'needs-child-id',
                        src: '',
                        alt: 'alt description',
                        position: EditorPositionTypeEnum.left,
                        caption: 'image caption text',
                        date: Date.now().toString(),
                        progress: 0
                    } as IImageBlock;
                case EditorBlockTypeEnum.video:
                     return {
                        id: newId,
                        tag: EditorBlockTypeEnum.video,
                        parentId: props?.block?.id ?? 'needs-parent-id',
                        childId: props?.block?.id ?? 'needs-child-id',
                        src: '',
                        alt: 'alt description',
                        position: EditorPositionTypeEnum.left,
                        caption: 'image caption text',
                        date: Date.now().toString(),
                        progress: 0
                    } as IVideoBlock;
                default:
            }
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }
}
