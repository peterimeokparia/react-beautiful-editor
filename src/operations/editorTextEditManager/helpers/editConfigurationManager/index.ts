import type { ICurrentAuthorEditorState, IEdits, TextEditProps } from "../../../../types";
import EditDiffGenerator from "../editDiffGenerator";


export default class EditConfigurationManager extends EditDiffGenerator {


    async generateCurrentAuthorEditorState( editProps: TextEditProps, currentAuthorEditorState?: ICurrentAuthorEditorState ) : Promise<ICurrentAuthorEditorState | undefined> {
        try {

            if ( !editProps ) throw Error( 'editProps is not defined!' );

            const editDiff = await this.getEditContentDiff( editProps );

            const edits: IEdits = {
              ...editProps,  
              editDiff: editDiff!, 
            };
            
            if ( currentAuthorEditorState ) {

                currentAuthorEditorState.edits.push( edits );

                return currentAuthorEditorState;
            }

            const sessionStorageKey = `editState-${editProps?.paragraphId}-${editProps?.author!}`;

            return {
                ...editProps,
                edits: [ edits ], 
                timeStamp: Date.now(),
                sessionStorageKey
            }
        } catch (error) {
            console.log('generateConfiguredEdits', error);
            throw error;   
        }
    }

}
