import type { IMessageDataMultipleChoiceSelectionProps, IMultipleChoiceSelectionControlButton } from "../../types";

export default class MultipleChoiceSelectionControlButton {
    private messageDataProps: IMessageDataMultipleChoiceSelectionProps | undefined;
    private button: IMultipleChoiceSelectionControlButton | undefined = undefined;

    constructor( messageDataProps: IMessageDataMultipleChoiceSelectionProps ) {
        this.messageDataProps = messageDataProps;        
    }   

    get Button() {
        try {
            return this.button!;
        } catch (error) {
            console.log('MultipleChoiceSelectionControlButton', error);
            throw error;
        }
    } 

    private set Button( button: IMultipleChoiceSelectionControlButton ) {
        try {
            this.button = button;
        } catch (error) {
            console.log('MultipleChoiceSelectionControlButton', error);
            throw error;
        }
    } 

    getButton( mainParagraphNode: HTMLElement ) {
        try {
            if ( !mainParagraphNode ) throw Error('mainParagraphNode is not defined!')

            const selectionControlButtonGroupContainer = ( mainParagraphNode
                .querySelector(`#${this.messageDataProps?.button?.selectionControlButtonGroupContainerId}`) as unknown as HTMLElement)!

            const button = this.generateNewSelectionControlButton( this.messageDataProps!, selectionControlButtonGroupContainer );
            if ( !button ) throw Error('button creation failed! No button defined!');

            const buttonToAttachToBtnGrpContainer = document.createElement( 'input' );
            buttonToAttachToBtnGrpContainer.id = button.id;
            buttonToAttachToBtnGrpContainer.type = 'radio'; // needs type option

            if ( !buttonToAttachToBtnGrpContainer ) throw Error( 'Radio button input is not defined!' );

            selectionControlButtonGroupContainer.appendChild( buttonToAttachToBtnGrpContainer );
 
            this.add( button );

            this.button = button;

            const buttonParagraphNode = this.generateSelectionControlButtonParagragraphNode( this.messageDataProps! );

            selectionControlButtonGroupContainer.appendChild( buttonParagraphNode );
            
        } catch (error) {
            console.log('getButton', error);
            throw error;
        }
    }


    private generateSelectionControlButtonParagragraphNode( messageDataSelectionControlProps: IMessageDataMultipleChoiceSelectionProps ) {
        try {
            if ( !messageDataSelectionControlProps ) throw Error('messageDataSelectionControlProps is not defined!');
            
            const selectionControlButtonParagraphNode = document.createElement('p')!;
            if ( !selectionControlButtonParagraphNode ) throw Error('selectionControlButtonParagraphNode is not defined!');

            selectionControlButtonParagraphNode.id = this.messageDataProps?.button.selectionControlButtonOptionNodeElementId!;
            selectionControlButtonParagraphNode.classList.add('custom-selection-control-option');
            selectionControlButtonParagraphNode.setAttribute('contenteditable', 'true'); // Make only this span editable

            const indicatorSpanNode = document.createElement('span');
            if ( !indicatorSpanNode ) throw Error('indicatorSpanNode is not defined!');

            indicatorSpanNode.classList.add('custom-selection-control-indicator');
            selectionControlButtonParagraphNode.appendChild( indicatorSpanNode );

            const contentAreaSpanNode = document.createElement('span');
            if ( !contentAreaSpanNode ) throw Error('contentAreaSpanNode is not defined!');

            contentAreaSpanNode.classList.add('custom-selection-control-content');
            contentAreaSpanNode.setAttribute('contenteditable', 'true'); // Make only this span editable
            selectionControlButtonParagraphNode.appendChild( contentAreaSpanNode );

            return selectionControlButtonParagraphNode;

        } catch (error) {
            console.log('generateSelectionControlParagragraphNode', error)
            throw error;
        }
    }


    private generateNewSelectionControlButton( messageDataSelectionControlProps: IMessageDataMultipleChoiceSelectionProps, selectionControlButtonGroupContainer: HTMLElement ) {
        try {
            if ( !messageDataSelectionControlProps ) throw Error('messageDataSelectionControlProps is not defined!');
            if ( !selectionControlButtonGroupContainer ) throw Error('selectionControlButtonGroupContainer is not defined!');

            const button = {
                id: this.messageDataProps?.button.id!,
                groupId: this.messageDataProps?.groupId!,
                groupName: this.messageDataProps?.groupName!,
                selectionControlButtonOptionValue: this.messageDataProps?.button.selectionControlButtonOptionValue!,
                selectionControlButtonOptionNodeElementId: this.messageDataProps?.button?.selectionControlButtonOptionNodeElementId!,
                selectionControlButtonGroupContainerId: this.messageDataProps?.button.selectionControlButtonGroupContainerId!
            };

            return button;

        } catch (error) {
            console.log('generateNewSelectionControlButton', error);
            throw error;
        }
    }


    addButton( selectionControlButton: IMultipleChoiceSelectionControlButton ) {
        try {
            if ( !selectionControlButton ) throw Error('selectionControlButton is not defined!');

            return this.add( selectionControlButton );

        } catch (error) {
            console.log('addButton', error)
            throw error;
        } 
    }


    private add( selectionControlButton: IMultipleChoiceSelectionControlButton ) {
        try {
            
            const buttonExists = this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.find(btn => btn!.id === selectionControlButton?.id );

            if ( !buttonExists ) {

               this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.splice( 0, 0, selectionControlButton );
            }

            return this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection;

        } catch (error) {
            console.log('MultipleChoiceSelectionControlButton: add', error);
            throw error;
        }
    }


    saveButton( selectionControlButton: IMultipleChoiceSelectionControlButton, buttonWithUpdates: IMultipleChoiceSelectionControlButton ) {
        try {
            if ( !selectionControlButton ) throw Error('selectionControlButton is not defined!');
            if ( !buttonWithUpdates ) throw Error('buttonWithUpdates is not defined!');

            this.save( selectionControlButton,  buttonWithUpdates );

        } catch (error) {
            console.log('addButton', error)
            throw error;
        } 
    }


    private save( selectionControlButton: IMultipleChoiceSelectionControlButton, buttonWithUpdates: IMultipleChoiceSelectionControlButton ) {
       try {
            
            const buttonExists = this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.findIndex(btn => btn!.id === selectionControlButton?.id )!;

            if ( buttonExists > -1 ) {

                this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.splice( buttonExists, 1, buttonWithUpdates );
            }

            return this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection;

       } catch (error) {
            console.log('', error);
            throw error;
       }
    }


    deleteButton( selectionControlButton: IMultipleChoiceSelectionControlButton ) {
        try {
            if ( !selectionControlButton ) throw Error('selectionControlButton is not defined!');

            this.remove( selectionControlButton );
            
        } catch (error) {
            console.log('addButton', error)
            throw error;
        } 
    }


    private remove( selectionControlButton: IMultipleChoiceSelectionControlButton ) {
        try {
        
            const buttonExists = (this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.findIndex(btn => btn!.id === selectionControlButton?.id ))!;

            if ( buttonExists > -1 ) {

                this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection.splice( buttonExists, 1 );
            }

            return this.messageDataProps?.multipleChoiceSelectionControlButtonGroupCollection;

        } catch (error) {
            console.log('', error);
            throw error;
        }
    }

    
}