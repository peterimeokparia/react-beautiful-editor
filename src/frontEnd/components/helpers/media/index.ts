import type { IFileUploadBlock, IImageBlock } from "../../../../types";
import { EditorPositionTypeEnum } from "../../../../enums";

export default class Media {
 
    constructor() {};

    generateMediaBlock(fileUploadBlock: IFileUploadBlock) {
        try {
            if ( !fileUploadBlock ) throw Error('fileUploadBlock is not defined!');
          
            const imageBlock: IImageBlock =  {
                ...fileUploadBlock,
                position: EditorPositionTypeEnum.left
            };
            return imageBlock;
        } catch (error) {
            console.log('generateImageBlock', error);
            throw error;
        }
    }

    handleMediaPositionChange(position: EditorPositionTypeEnum, ...rest: IImageBlock[] ): IImageBlock {
        try {
            if ( !position ) throw Error(' is not defined!');

                const imageBlock = rest[0];

                rest.splice( 0, 1, { ...imageBlock, position } );

                return rest[0];
        } catch (error) {
            console.log('handleMediaPositionChange', error);
            throw error;
        }
    }
}