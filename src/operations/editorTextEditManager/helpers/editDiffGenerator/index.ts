
import type { IEditDiff, TextEditProps } from "../../../../types";
import { isEqual } from "lodash";
import * as JsDiff from 'diff';

export default class EditDiffGenerator {

    constructor() {}

    getEditContentDiff( editProps: TextEditProps,  timer: number = 250 ): Promise< IEditDiff[] | null > {
      return new Promise(( resolve, reject ) => {

        if ( !editProps ) {
          reject( 'editProps is not defined!' );
        }
        
        const initialTextContent = editProps?.initialTextContent;
        if ( !initialTextContent ) {  reject( 'initialTextContent is not defined!'  ); }

        const paragraphId = editProps?.paragraphId;
        if ( !paragraphId ) {  reject( 'paragraphId is not defined!'  ); }

        let timeOutHandler: ReturnType<typeof setTimeout> | undefined = undefined;

        const paragraphNode = document.getElementById( paragraphId );
        if ( !paragraphNode ) throw Error('ParagraphNode is not defined!');

        const isEqualState = isEqual( initialTextContent, paragraphNode?.textContent );

        if ( isEqualState ) {
          resolve( null );
        }
        
        if ( !isEqualState ) {
          
          if ( timeOutHandler ) {
            clearTimeout( timeOutHandler );
          }

          try {
            timeOutHandler = setTimeout( () => {

              resolve( this.getDifferences( initialTextContent, paragraphNode ) );
            }, timer );
          } catch (error) {
            reject( (error as Error).message );
          }
        };
      });      
    }


    private getDifferences( initialText: string, paragraphNode: HTMLElement ) {
      try {
          return  JsDiff.diffWordsWithSpace(initialText, paragraphNode.textContent);
      } catch (error) {
          console.log('configureEdits', error);
          throw error;
      }
    }

}
