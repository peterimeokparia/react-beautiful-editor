import { FileUploadTestHelper } from './fileUploadTestHelper';
import { render, screen, waitFor } from '@testing-library/react';
import { FileMimeTypeEnum } from '../../../../../enums';
import FileUploadTestComponent from './fileUploadTestHelper/component/fileUploadComponent';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import '@testing-library/jest-dom';


describe('Handle file upload', () => {

   it('handle file selection', async () => {

    const {
      fileUploadProps,
      mockHandleFileUpload
    } = await new FileUploadTestHelper().arrange_Handle_File_Upload();

    const { selectedFiles } = fileUploadProps;

    render( <FileUploadTestComponent {...fileUploadProps}/> );

    const inputEl = screen.getByTestId('paragraph-block-file-upload-input') as HTMLInputElement;

    const file = new File(['hello'], 'hello.png', { type: 'image/png' });

    await userEvent.upload(inputEl, file);

    await waitFor(async () => { 
      expect(mockHandleFileUpload).toHaveBeenCalled();
      expect(mockHandleFileUpload).toHaveBeenCalledTimes(1);
      expect(inputEl.files).toHaveLength(1);
      expect(inputEl.files![0].name).toBe('hello.png');
      expect(inputEl.files![0].type).toBe('image/png');
      expect(selectedFiles?.length).toStrictEqual(1);
      expect(selectedFiles[0].name).toBe('hello.png'); 
      expect(selectedFiles[0].type).toBe('image/png');
    });
  });


  it('handles multiple file selection', async () => {

    const {
      fileUploadProps,
      mockHandleFileUpload
    } = await new FileUploadTestHelper().arrange_Handle_File_Upload();

    const { selectedFiles } = fileUploadProps;

    render( <FileUploadTestComponent {...fileUploadProps}/> );

    const inputEl = screen.getByTestId('paragraph-block-file-upload-input') as HTMLInputElement;

    const helloPng = new File(['hello'], 'hello.png', { type: 'image/png' });
    const sayPng = new File(['say'], 'say.png', { type: 'image/png' });
    const byePng = new File(['bye'], 'bye.png', { type: 'image/png' });

    await userEvent.upload(inputEl, [helloPng, sayPng, byePng]);

    await waitFor(async () => { 
      expect(mockHandleFileUpload).toHaveBeenCalled();
      expect(mockHandleFileUpload).toHaveBeenCalledTimes(1);
      expect(inputEl.files).toHaveLength(3);
      expect(inputEl.files![0].name).toBe('hello.png');
      expect(inputEl.files![0].type).toBe('image/png');
      expect(inputEl.files![1].name).toBe('say.png');
      expect(inputEl.files![1].type).toBe('image/png');
      expect(inputEl.files![2].name).toBe('bye.png');
      expect(inputEl.files![2].type).toBe('image/png');
      expect(selectedFiles?.length).toStrictEqual(3);
      expect(selectedFiles![2].name).toBe('hello.png');
      expect(selectedFiles![2].type).toBe('image/png');
      expect(selectedFiles![1].name).toBe('say.png');
      expect(selectedFiles![1].type).toBe('image/png');
      expect(selectedFiles![0].name).toBe('bye.png');
      expect(selectedFiles![0].type).toBe('image/png');
    });

  });


  it('negotiate mime type, return image', async () => {

     const {
      fileUpload,
    } = await new FileUploadTestHelper().arrange_Handle_File_Upload();

    const file = new File(['bye'], 'bye.png', { type: 'image/png' });

    const result = fileUpload.negotiateMimeType(file?.type);

    expect(result !== undefined).toBe(true);
    expect(result).toBe(FileMimeTypeEnum.image);
  });


  it('negotiate mime type, return default', async () => {

     const {
      fileUpload,
    } = await new FileUploadTestHelper().arrange_Handle_File_Upload();

    const result = fileUpload.negotiateMimeType('other');

    expect(result !== undefined).toBe(true);
    expect(result).toBe(FileMimeTypeEnum.default);
  });


  it('handles multi-file upload', async () => {

    const {
      fileUploadProps,
    } = await new FileUploadTestHelper().arrange_Handle_File_Upload();

    jest.mock('axios');
    const mockedAxios = axios as jest.Mocked<typeof axios>;
    // mockedAxios.post.mockResolvedValue(mockResponse); << keep axios set up

    const mockResponse = ( url: string, data: any) => {
      return {status: 200, data: { message: 'Upload successful', status: 200, statusText: '', headers: {}, config: {}, url, data }}
    };

    jest.spyOn(axios, 'post').mockImplementation( (url: string, data: any) => new Promise( (resolve) => {
      resolve( mockResponse( url, data ) );
    }));

    const mockFile = new File(['file content'], 'filename.txt');
    const mockFile2 = new File(['file content'], 'filename.txt');
    const helloPng = new File(['hello'], 'hello.png', { type: 'image/png' });
    const sayPng = new File(['say'], 'say.png', { type: 'image/png' });
    const byePng = new File(['bye'], 'bye.png', { type: 'image/png' });

    render( <FileUploadTestComponent {...fileUploadProps}/> );

    const inputEl = screen.getByTestId('paragraph-block-file-upload-input') as HTMLInputElement;
    if ( inputEl ) {
      await userEvent.upload(inputEl, [mockFile, mockFile2, helloPng, sayPng, byePng]);
    }

    const inputButton = screen.getByTestId('paragraph-block-file-upload-input-button') as HTMLInputElement;
    if ( inputButton ) {
      await userEvent.click(inputButton);
    }

    const postCallArgs = mockedAxios.post.mock.calls[0];
    // The config object (containing onUploadProgress) is the third argument (index 2)
    const config = postCallArgs[2];
    // console.log('mockedSpeficFile', ((mockedAxios.post.mock.calls[0]))); << keep
    const onUploadProgress = config?.onUploadProgress;
    // Simulate progress events
    if (onUploadProgress) {
      // Simulate 50% progress
      onUploadProgress({ loaded: 50, total: 100, progress: 0.5, bytes: 50, rate: 0 } as any);
      // Simulate 100% progress
      onUploadProgress({ loaded: 100, total: 100, progress: 1.0, bytes: 100, rate: 0 } as any);
    }
    // Await the original promise to resolve
    // await uploadPromise;
      await waitFor(async () => { 
        const { uploadedFiles, selectedFiles } = fileUploadProps;
        selectedFiles.reverse();
        expect(uploadedFiles?.length).toStrictEqual(selectedFiles?.length); // selected files === uploaded files
        uploadedFiles.forEach((upload, index) => {
          expect(upload?.parentId).toStrictEqual('001');
          expect(upload?.childId).toStrictEqual('001');
          expect(upload?.progress).toStrictEqual(100);
          expect(upload?.file?.name).toStrictEqual(selectedFiles[index]?.name);
          expect(upload?.file?.type).toBe(selectedFiles[index]?.type);
        });
    });
  });

  


  it.skip('insert file upload content at click location', async () => {
    //   const parentBlock = block;
    //   const childBlock = block;
    //   const onClickFileUpload = jest.fn();
    //   const onContentUpload = jest.fn();
      
    //   const fileContent = ;
    //   const mockFile = new File([fileContent], 'testImage.jpeg', { type: 'image/plain' });

    //   const fileUpload = new FileUpload();

    //   // const clickUser = user.setup();

    //   // const multipleChoiceParagraphBlock: MultipleChoiceParagraphBlock = {
    //   //   id: '001',
    //   //   tag: 'multipleChoiceParagraph',
    //   //   questionId: '001',
    //   //   content: 'Say something...',
    //   //   index: 0,
    //   //   choices: []
    //   // };

    //   // const index = 0;
    //   // const onChange = jest.fn();
    //   // const handleKeyDown = jest.fn(); 
    //   // const onMouseDown = jest.fn();
    //   // const onMouseUp = jest.fn();
    //   // const onDelete = jest.fn();
    //   // const choiceOnChange = jest.fn();
    //   // const addMultipleChoiceOption = jest.fn();
    //   // const handleMultipleChoiceHtmlChange = jest.fn();

    //   // const props = { 
    //   //   block: multipleChoiceParagraphBlock, 
    //   //   index, 
    //   //   onChange, 
    //   //   handleKeyDown,
    //   //   onMouseDown,
    //   //   onMouseUp,
    //   //   onDelete,
    //   //   choiceOnChange, 
    //   //   addMultipleChoiceOption,
    //   //   handleMultipleChoiceHtmlChange
    //   // };
      
    //   // render( <MultipleChoiceParagraphBlockComponent { ...props } /> );
    //   // const addNewInputOptionButton = screen.getByTestId('add-new-input-option-radio-btn');
    //   // // Workaround for JSDOM limitation: set innerHTML directly and fire input event
    //   // await clickUser.click(addNewInputOptionButton);

    //   // const mainDiv = screen.getByTestId('main-div');
    //   // const radioButtonOptionExists = mainDiv.querySelector('input[name="choice-001"]');
    //   // expect(radioButtonOptionExists !== undefined).toBe(true);
    //   // expect((radioButtonOptionExists as HTMLInputElement)?.name).toStrictEqual('choice-001');
    //   // expect(addNewInputOptionButton !== undefined).toBe(true);
    //   // expect(mainDiv).toHaveClass('editor-block multiple-choice-block multipleChoiceParagraph');
  });

});
