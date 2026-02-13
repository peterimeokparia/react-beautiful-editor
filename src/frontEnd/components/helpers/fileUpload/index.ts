import type { ChangeEvent } from "react";
import type { handleFileUploadProps } from "./helpers";
// import type { AxiosProgressEvent } from 'axios';
import type { IEditorBlock, IFileBlock, IFileUploadBlock, IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../../types";
import { EditorBlockTypeEnum, EditorPositionTypeEnum, FileMimeTypeEnum } from "../../../../enums";
import axios from 'axios';

export default class FileUpload {
    private _parentBlock: IParagraphBlock | IMultipleChoiceParagraphBlock | undefined;
    private _childBlock: IMultipleChoice | undefined;
    private _clickEvent: IMessageData | undefined;
    private _fileCollection: File[] | undefined;
    private _uploadProgress: number = 0;

    constructor(){}

    get parentBlock(){ return this._parentBlock; };
    set parentBlock( block: (IParagraphBlock | IMultipleChoiceParagraphBlock | undefined) ){ this._parentBlock = block; };

    get childBlock(){ return this._childBlock; };
    set childBlock( block: (IMultipleChoice | undefined) ){ this._childBlock = block; };

    get fileCollection(){ return this._fileCollection; };
    set fileCollection( fileCollection: (File[] | undefined) ){ this._fileCollection = fileCollection; };

    get uploadProgress(){ return this._uploadProgress; };
    set uploadProgress( uploadProgress: number ){ this._uploadProgress = uploadProgress; };

    get clickEvent(){ return this._clickEvent; };
    set clickEvent( clickEvent: IMessageData | undefined ){ this._clickEvent = clickEvent; }; 

    // handle edge case(s) for file upload failure
    async handleFileSelection( event: ChangeEvent<HTMLInputElement>, handleSelectedFiles: ( selectedInputFiles: File[]) => void ) {
      try {
          if ( !event ) throw Error('fileupload input event is not defined');
          if ( !event?.target?.files ) throw Error('Files is not defined!');

          this.fileCollection = Array.from(event?.target?.files)?.map( file => { return file; });
          handleSelectedFiles( this.fileCollection! );
      } catch (error) {
        console.log('error');
        throw error;
      }
    };
 
    async handleFileUpload({ ...props }: handleFileUploadProps) {
      try {
          if (!props) throw Error('props is not defined!');

          console.log('handleFileUpload editor operations',props, props.editorOperations)

          this.parentBlock = this.parentBlock ?? props.editorOperations?.selectedParentBlock;
          this.childBlock = this.childBlock ?? props.editorOperations?.selectedChildBlock;

          console.log('handleFileUpload fileUpload', this.parentBlock, this.childBlock)

          const { uploadProgressStatus, addNewFileBlock } = props;

          const uploadedFilesCollection: IFileUploadBlock[] = [];

          const promisifiedFileCollection = props?.selectedFiles!.map( async (file) => {

            const formData = new FormData();
            formData.append('file', file);

            const fileBlockData: IFileUploadBlock = Object.assign({
              id: crypto.randomUUID(),
              parentId: this.parentBlock?.id! ?? props?.parentBlock,
              childId: this.childBlock?.id ?? props?.childBlock, 
              fileName: file?.name, 
              progress: 0, 
              file,
              src: '',
              caption: '',
              alt: '',
              position: EditorPositionTypeEnum.right,
              tag: this.negotiateFileUploadBlockType(this.negotiateMimeType(file?.type))
            }, {});

            uploadedFilesCollection.splice(0, 0, fileBlockData);

            const response = await axios.post('https://httpbin.org/post', formData, {
              onUploadProgress: async (progressEvent) => {
                const progress = Math.round(
                  (progressEvent.loaded * 100) / (progressEvent.total || 1),
                );

                this.uploadProgress = progress;
                uploadProgressStatus(uploadedFilesCollection, progress, this);
              }
            });

            if (response) {
              return response?.data;
            }
        });

        const done = await Promise.resolve(promisifiedFileCollection);
        if ( !done ) return;

        const fileBlock = await this.handleUploadedFiles( uploadedFilesCollection );
        if ( !fileBlock ) return;

        addNewFileBlock( {...fileBlock, file: undefined } ); 
        
      } catch (error) {
        console.log('error', error);
        throw error;
      }
    }

    async handleUploadedFiles(uploadedFiles: IFileUploadBlock[]): Promise<(IEditorBlock | IFileUploadBlock | IFileBlock | undefined)>{
              
        if ( uploadedFiles.length === 0 ) return; 

        return new Promise((resolve, reject) => {
          uploadedFiles.forEach((block) => {
            const reader = new FileReader();
            if ( !reader ) throw Error('reader is not defined!');
    
                reader.onload = ( e: ProgressEvent<FileReader> ) => {
                  const src = e?.target?.result as string;
                  if ( !src ) throw Error('src is not defined!');
                  resolve( {...block, src: 'https://picsum.photos/id/237/200/300' });
                };
    
                reader.onerror = (error: any) => {
                  console.error('FileReader error: ', error);
                  reject(error?.message)
                };
    
                // Start reading the file
                // Use readAsDataURL for image sources, or readAsText for text files
                reader.readAsDataURL(block?.file!);
            });
          });
        
    }

    negotiateMimeType(mimeType: string) {
      try {
          if (!mimeType) throw Error('mimeType is not defined!');
          if (mimeType.startsWith(FileMimeTypeEnum.image)) return FileMimeTypeEnum.image;
          if (mimeType.startsWith(FileMimeTypeEnum.video)) return FileMimeTypeEnum.video;
          if (mimeType.startsWith(FileMimeTypeEnum.audio)) return FileMimeTypeEnum.audio;
          if (mimeType.startsWith(FileMimeTypeEnum.text)) return FileMimeTypeEnum.text;
          if (mimeType === FileMimeTypeEnum.pdf) return FileMimeTypeEnum.pdf;
          return FileMimeTypeEnum.default;
      } catch (error) {
        console.log('error', error);
        throw error;
      }
    };

     negotiateFileUploadBlockType(negotiatedType: FileMimeTypeEnum) {
      try {
          if (!negotiatedType) throw Error('negotiatedType is not defined!');
          if (negotiatedType === FileMimeTypeEnum.image) return EditorBlockTypeEnum.image
          if (negotiatedType === FileMimeTypeEnum.video) return EditorBlockTypeEnum.video;
          if (negotiatedType === FileMimeTypeEnum.audio) return EditorBlockTypeEnum.audio;
          if (negotiatedType === FileMimeTypeEnum.text) return EditorBlockTypeEnum.text;
          if (negotiatedType === FileMimeTypeEnum.pdf) return EditorBlockTypeEnum.pdf;
          return FileMimeTypeEnum.default;
      } catch (error) {
        console.log('error', error);
        throw error;
      }
    };

}
