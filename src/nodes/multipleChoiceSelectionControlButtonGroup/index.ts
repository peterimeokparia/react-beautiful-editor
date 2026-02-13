import type { IMessageDataMultipleChoiceSelectionProps, IMultipleChoiceSelectionControlButton } from "../../types";
import MultipleChoiceSelectionControlButton from "../multipleChoiceSelectionControlButton";


export default class MultipleChoiceSelectionControlButtonGroup {
    private messageDataProps: IMessageDataMultipleChoiceSelectionProps | undefined; 
    
    constructor( messageDataProps: IMessageDataMultipleChoiceSelectionProps ) {
        this.messageDataProps = messageDataProps;
    }

    get Collection() {
         try {

            return this;

        } catch (error) {
            console.log('getMultipleChoiceSelectionControlButtonGroup', error);
            throw error;
        }
    }

    getMultipleChoiceSelectionControlButtonGroup() {
        try {

            return this;

        } catch (error) {
            console.log('getMultipleChoiceSelectionControlButtonGroup', error);
            throw error;
        }
    }


    addSelectionControlGroupContainer( paragraphNode: HTMLElement ): HTMLElement | true | undefined {
        try {
            if ( !paragraphNode ) throw Error('paragraphNode is not defined!');

            return this.addNewSelectionControlGroupContainer( paragraphNode );

        } catch (error) {
            console.log('addSelectionControlButtonGroupContainer', error);
            throw error;
        }
    }


    private addNewSelectionControlGroupContainer( paragraphNode: HTMLElement ): HTMLElement | true | undefined {
        try {
            if ( !paragraphNode ) throw Error('paragraphNode is not defined!');

            const isRadioButtonContainer = document.getElementById( this.messageDataProps?.button.selectionControlButtonGroupContainerId! );
            
            if ( !isRadioButtonContainer ) {

                const radioButtonGrpContainer = document.createElement('span'); 
                radioButtonGrpContainer.id = this.messageDataProps?.button.selectionControlButtonGroupContainerId!;
                // radioButtonGrpContainer.classList.add( this.messageDataProps?.button.selectionControlButtonGroupClassName! ); // display:block

                radioButtonGrpContainer.classList.add( 'radio-control-button-group-container-className' ); // display:block
               
                radioButtonGrpContainer.contentEditable = 'false';
        
                paragraphNode.appendChild( radioButtonGrpContainer );

                return radioButtonGrpContainer;
            }

            return true;

        } catch (error) {
            console.log('addSelectionControlButtonGroupContainer', error);
            const paragraphNodeNotFound = ( error as Error )?.message.includes('paragraphNode is not defined!');
            if (paragraphNodeNotFound) {
                const paragraph = document.getElementById( this.messageDataProps?.paragraphNodeId! );
                if ( paragraph ) {
                    return this.addSelectionControlGroupContainer( paragraph );
                }
            }
            throw error;
        }
    }


    addSelectionControlButtonToGroupContainer( parentParagraph: HTMLElement ) {
       try {
            if ( !parentParagraph ) throw Error('parentParagraph is not defined!');

            return this.addNewSelectionControlButtonToGroup( parentParagraph );

       } catch (error) {
            console.log('addSelectionControlButtonToGroupContainer', error)
            throw error;
       }
    }


    private addNewSelectionControlButtonToGroup( parentParagraph: HTMLElement ): IMultipleChoiceSelectionControlButton | undefined {
        try {
            if ( !parentParagraph ) throw Error('parentParagraph is not defined!');

            const multipleChoiceSelectionControlButtonControl = new MultipleChoiceSelectionControlButton( this.messageDataProps! );
            if ( !multipleChoiceSelectionControlButtonControl ) throw Error('multipleChoiceSelectionControlButtonControl is not defined')

            multipleChoiceSelectionControlButtonControl.getButton( parentParagraph );

            return multipleChoiceSelectionControlButtonControl.Button;
             
        } catch (error) {
            console.log('addNewSelectionControlButtonToGroup error', error);
            const grpContainerNotFound = (error as Error)?.message.includes('selectionControlButtonGroupContainer is not defined!');
            if ( grpContainerNotFound ) {
                const parentParagraph = document.getElementById( this.messageDataProps?.paragraphNodeId! );
                if ( !parentParagraph ) throw Error();
                
                const result = this.addSelectionControlGroupContainer( parentParagraph );
                if ( !result ) throw Error();
                
                return this.addNewSelectionControlButtonToGroup( parentParagraph );
            }
            throw error;
        }
    }


    removeSelectionControlButtonFromGroupContainer( btnToRemove: IMultipleChoiceSelectionControlButton | undefined ) {
        try {
            if ( !btnToRemove ) throw Error('btnToRemove is not defined!');

            return this.deleteSelectionControlButtonFromGroup( btnToRemove );

        } catch (error) {
            console.log('removeSelectionControlButtonFromGroupContainer', error);
            throw error;
        }
    }


    private deleteSelectionControlButtonFromGroup( btnToRemove: IMultipleChoiceSelectionControlButton ) {
        try {
    
            const btnToRemoveIndex = this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.findIndex(btn => btn?.id === btnToRemove?.id )!;
            if ( btnToRemoveIndex > -1 ) {

                this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.splice( btnToRemoveIndex, 1 );
            }

            return this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection;

        } catch (error) {
            console.log('deleteSelectionControlButtonFromGroup', error);
            throw error;
        }
    }
}