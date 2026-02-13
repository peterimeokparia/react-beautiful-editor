import { EditorBlockTypeEnum, EditorPositionTypeEnum } from '../../../../../enums';
import Media from '..';
import MediaTestHelper from './mediaTestHelper';
import '@testing-library/jest-dom';


describe('Handle media files', () => {
 
  it('generate an imageBlock', () => {

    const testHelper = new MediaTestHelper();

    const {
      parentBlock,
      caption,
      alt,
      source
    } = testHelper.arrange_Generate_An_ImageBlock();

    const media = new Media();
    const id = crypto.randomUUID();

    const mediaBlock = media.generateMediaBlock(
      parentBlock,
      parentBlock,
      id,
      source,
      caption,
      alt
    );

    expect(mediaBlock !== undefined ).toBe( true );
    expect(mediaBlock.tag).toStrictEqual( EditorBlockTypeEnum.image);
    expect(mediaBlock.caption).toStrictEqual(caption);
    expect(mediaBlock.src).toStrictEqual(source);
    expect(mediaBlock.alt).toStrictEqual(alt);
    expect(mediaBlock.position).toStrictEqual(EditorPositionTypeEnum.left);
  });


  it('generates position change', async () => {

    const testHelper = new MediaTestHelper();

    const {
      parentBlock,
      caption,
      alt,
      source,
      media
    } = testHelper.arrange_Generate_Position_OnChange();

      const id = crypto.randomUUID();
      const mediaBlock = media.generateMediaBlock(
        parentBlock,
        parentBlock,
        id,
        source,
        caption,
        alt
      );

    const updatedMedia = media.handleMediaPositionChange( EditorPositionTypeEnum.right, mediaBlock );

    expect(updatedMedia !== undefined ).toBe( true );
    expect(updatedMedia.tag).toStrictEqual( EditorBlockTypeEnum.image);
    expect(updatedMedia.caption).toStrictEqual(caption);
    expect(updatedMedia.src).toStrictEqual(source);
    expect(updatedMedia.alt).toStrictEqual(alt);
    expect(updatedMedia.position).toStrictEqual(EditorPositionTypeEnum.right);
  });


  it('inserts media file at cursor position', async () => {

    const testHelper = new MediaTestHelper();

    const {
      parentBlock,
      clickNodesEventMessageData,
      media
    } = testHelper.arrange_Insert_Media_File_At_Cursor_Position();

      const id = 'static-image-id';
      const source = 'test';
      const caption = 'caption';
      const alt = 'alt';

      const mediaBlock = media.generateMediaBlock( parentBlock, parentBlock,
        id,
        source,
        caption,
        alt
      );

    media.insertMediaFileAtCursorPosition( clickNodesEventMessageData, mediaBlock );

    const paragraphNode = document.getElementById(parentBlock?.id);
    expect(paragraphNode?.childNodes[1]?.nodeName !== undefined ).toBe( true );
    expect(paragraphNode?.childNodes[1]?.nodeName).toStrictEqual( 'IMG' );

    const imageElement = ( paragraphNode?.childNodes[1] as unknown as HTMLImageElement );
    expect(imageElement.src).toStrictEqual( `http://localhost/${source}` );
    expect(imageElement.alt).toStrictEqual( alt );
    
  });

});
