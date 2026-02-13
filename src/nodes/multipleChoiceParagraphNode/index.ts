import type { IMessageData, IMessageDataMultipleChoiceParagraphNodeProps, IMessageDataMultipleChoiceSelectionProps } from "../../types";
import { WsMessageEnum } from "../../enums";
import MultipleChoiceSelectionControlButtonGroup from "../multipleChoiceSelectionControlButtonGroup";
import './index.css'

type HandleCheckBoxButtonGroupProps = {    
    buttonGroupContainerId: string, 
    paragraphNodeAddNewSelectionControlButtonGrpId: string,
    buttonGroupClassName: string,
    testId: string
};

export default class MultipleChoiceParagraphNode {
    private editor: HTMLElement | undefined;
    multipleChoiceParagraphNodeRadioButtonGroup: MultipleChoiceSelectionControlButtonGroup | undefined;
    multipleChoiceParagraphNodeCheckBoxButtonGroup: MultipleChoiceSelectionControlButtonGroup | undefined; 
    private messageDataProps: IMessageDataMultipleChoiceParagraphNodeProps | undefined; 
 
    constructor(
        // _editor: HTMLElement,
        // message: IMessageData
    ) {
        // console.log('this.messageDataProps', message, message?.multipleChoiceParagraphNodeProps)

        // this.messageDataProps =  message?.multipleChoiceParagraphNodeProps!;
        // this.editor = _editor;

        // this.messageDataProps.radio!.multipleChoiceSelectionControlButtonGroupCollection = [];
        // this.multipleChoiceParagraphNodeRadioButtonGroup = new MultipleChoiceSelectionControlButtonGroup( this.messageDataProps!.radio! );
        
        // this.messageDataProps.checkBox!.multipleChoiceSelectionControlButtonGroupCollection = [];
        // this.multipleChoiceParagraphNodeCheckBoxButtonGroup = new MultipleChoiceSelectionControlButtonGroup( this.messageDataProps!.checkBox! ); 
    } 


    handleWsMessage( editor: HTMLElement, message: IMessageData ) {
        try {
          
            if ( !message ) throw Error(`MultipleChoiceParagraphNode: 
              handleWsMessage: messageData not set.`);

            this.editor = editor ?? document.getElementById('editor'); 

            if ( message.messageId === WsMessageEnum.AddNewMultipleChoiceParagraphNode ) {

                this.messageDataProps =  message?.multipleChoiceParagraphNodeProps!;

                this.messageDataProps!.radio!.multipleChoiceSelectionControlButtonGroupCollection = [];
                this.multipleChoiceParagraphNodeRadioButtonGroup = new MultipleChoiceSelectionControlButtonGroup( this.messageDataProps!.radio! );
                
                this.messageDataProps!.checkBox!.multipleChoiceSelectionControlButtonGroupCollection = [];
                this.multipleChoiceParagraphNodeCheckBoxButtonGroup = new MultipleChoiceSelectionControlButtonGroup( this.messageDataProps!.checkBox! );

                new MultipleChoiceParagraphNode()?.addParagraphNode( this.messageDataProps! );
            }
              

        } catch ( error: any ) {
          console.log( 'handleWsMessage', error );
          throw error;
        }
    }


    addParagraphNode( messageDataProps: IMessageDataMultipleChoiceParagraphNodeProps ) {
        try {
            console.log('messageDataProps', 
                messageDataProps
            )
            messageDataProps!.radio!.multipleChoiceSelectionControlButtonGroupCollection = [];
            this.multipleChoiceParagraphNodeRadioButtonGroup = new MultipleChoiceSelectionControlButtonGroup( messageDataProps!.radio! );
                
            messageDataProps!.checkBox!.multipleChoiceSelectionControlButtonGroupCollection = [];
            this.multipleChoiceParagraphNodeCheckBoxButtonGroup = new MultipleChoiceSelectionControlButtonGroup( messageDataProps!.checkBox! );

            console.log('addParagraph this.messageDataProps', messageDataProps)

            const editor = this.editor ?? document.getElementById('editor');
            if ( !editor ) throw Error('editor is not defined!');

            const paragraphNode = document.createElement('p');
            if ( !paragraphNode ) throw Error('paragraphNode is not defined!');

            paragraphNode.appendChild(document.createTextNode(`\u200B`));
            paragraphNode.id = messageDataProps?.paragraphNodeId!;

            const handleBtnGrpProps = this.handleRadioButtonGroupProps( messageDataProps?.radio!, "multiple-choice-custom-radio-button-add" );
            const { buttonGroupContainerId, paragraphNodeAddNewSelectionControlButtonGrpId, buttonGroupClassName, testId } = handleBtnGrpProps;
            const buttonGrp = this.multipleChoiceParagraphNodeRadioButtonGroup!
            
            const buttonContainer = document.getElementById( buttonGroupContainerId! );
            if ( !buttonContainer ) {

                const result = buttonGrp.addSelectionControlGroupContainer( paragraphNode ) as unknown as HTMLElement;
                if ( !result ) throw Error('buttonGrp Group container was not added!'); 
            }

            let addNewSelectionControlButtonGrpBtn = document.getElementById( paragraphNodeAddNewSelectionControlButtonGrpId! )!
            if ( !addNewSelectionControlButtonGrpBtn ) {

                addNewSelectionControlButtonGrpBtn = this.createAddSelectionToGrpButton( paragraphNodeAddNewSelectionControlButtonGrpId!, buttonGroupClassName, testId );
                if ( !addNewSelectionControlButtonGrpBtn ) throw Error('addNewSelectionControlButtonGrpBtn button was not created!');
            }
            
            
            ( addNewSelectionControlButtonGrpBtn.click = () => {

                this.addSelectionOptionButtonToButtonGroup( paragraphNode, buttonGrp ); 

            }).bind( this )();

            paragraphNode.appendChild( addNewSelectionControlButtonGrpBtn ); 

            // this.addButtonGroupContainer( paragraphNode, this.multipleChoiceParagraphNodeRadioButtonGroup!, 
            //     this.handleRadioButtonGroupProps( messageDataProps?.radio!, "multiple-choice-custom-radio-button-add" ) 
            // );

            // this.addButtonGroupContainer( paragraphNode, this.multipleChoiceParagraphNodeCheckBoxButtonGroup!,  
            //     this.handleSelectionButtonGroupProps( messageDataProps?.checkBox!, "multiple-choice-custom-checkbox-button-add" ) 
            // );
  
            editor.append( paragraphNode );
    
            return true;

        } catch (error) {
            console.log('addNewParagraphNode: error', error);
            throw error;
        }
    }

   
    private addButtonGroupContainer( paragraphNode: HTMLElement, buttonGrp: MultipleChoiceSelectionControlButtonGroup, handleBtnGrpProps: HandleCheckBoxButtonGroupProps ) {
        try {
            if ( !paragraphNode ) throw Error('paragraphNode is not defined!');  
            if ( !buttonGrp ) throw Error('buttonGrp is not defined!'); 
            if ( !handleBtnGrpProps ) throw Error('handleBtnGrpProps is not defined!');  

            const { buttonGroupContainerId, paragraphNodeAddNewSelectionControlButtonGrpId, buttonGroupClassName, testId } = handleBtnGrpProps;

            const buttonContainer = document.getElementById( buttonGroupContainerId! );
            if ( !buttonContainer ) {

                const result = buttonGrp.addSelectionControlGroupContainer( paragraphNode ) as unknown as HTMLElement;
                if ( !result ) throw Error('buttonGrp Group container was not added!');                
            }

            let addNewSelectionControlButtonGrpBtn = document.getElementById( paragraphNodeAddNewSelectionControlButtonGrpId! )!
            if ( !addNewSelectionControlButtonGrpBtn ) {

                addNewSelectionControlButtonGrpBtn = this.createAddSelectionToGrpButton( paragraphNodeAddNewSelectionControlButtonGrpId!, buttonGroupClassName, testId );
            }
            
            if ( !addNewSelectionControlButtonGrpBtn ) throw Error('addNewSelectionControlButtonGrpBtn button was not created!');

            ( addNewSelectionControlButtonGrpBtn.click = () => {

                this.addSelectionOptionButtonToButtonGroup( paragraphNode, buttonGrp ); // change this!!!!???!!!

            }).bind( this )();

            paragraphNode.appendChild( addNewSelectionControlButtonGrpBtn ); 

        } catch (error) {
            console.log('error: addButtonGroupContainer', error);
            throw error;
        }
    }

    private handleRadioButtonGroupProps( controlSelection: IMessageDataMultipleChoiceSelectionProps, testId: string ){
        try {
            if ( !controlSelection ) throw Error('controlSelection prop is not defined!');
            const buttonProps = controlSelection?.button; 
            return {
                buttonGroupContainerId: buttonProps?.selectionControlButtonGroupContainerId!, 
                paragraphNodeAddNewSelectionControlButtonGrpId: controlSelection?.multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId!,
                buttonGroupClassName: buttonProps?.selectionControlButtonGroupClassName!, testId
            }   
        } catch (error) {
            console.log('handleRadioButtonGroupProps', error);
            throw error;
        }
    };


    private handleSelectionButtonGroupProps( controlSelection: IMessageDataMultipleChoiceSelectionProps, testId: string ){
        try {
            if ( !controlSelection ) throw Error('controlSelection prop is not defined!');
            const buttonProps = controlSelection?.button; 
            return {
                buttonGroupContainerId: buttonProps?.selectionControlButtonGroupContainerId!, 
                paragraphNodeAddNewSelectionControlButtonGrpId: controlSelection?.multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId!,
                buttonGroupClassName: buttonProps?.selectionControlButtonGroupClassName!, testId
            }   
        } catch (error) {
            console.log('handleSelectionButtonGroupProps', error);
            throw error;
        }
    };


    private createAddSelectionToGrpButton( btnId: string, btnGrpClassName: string, testId: string ) {
        try {
            
            const addNewSelectionOptionButtonGrpBtn = document.createElement('button');
            if ( !addNewSelectionOptionButtonGrpBtn ) throw Error('addNewSelectionOptionButtonGrpBtn is not defined!');

            addNewSelectionOptionButtonGrpBtn.id = btnId;
            addNewSelectionOptionButtonGrpBtn.setAttribute('data-testid', testId);
            addNewSelectionOptionButtonGrpBtn.classList.add( btnGrpClassName! );

            return addNewSelectionOptionButtonGrpBtn;

        } catch (error) {
            console.log('createAddSelectionToGrpButton', error);
            throw error;
        }
    }


    private addSelectionOptionButtonToButtonGroup( paragraphNode: HTMLElement, buttonGroup: MultipleChoiceSelectionControlButtonGroup ) {
        try {
            if ( !paragraphNode ) throw Error('paragraphNode is not defined!');
            if ( !buttonGroup ) throw Error('buttonGroup is not defined!');

            buttonGroup.addSelectionControlButtonToGroupContainer( paragraphNode );

        } catch (error) {
            console.log('error: addCustomRadioButtonGroup', error);
            throw error;
        }
    }

}

































// export interface IMessageDataMultipleChoiceParagraphNodeProps {
//   author: string;
//   groupId: string;
//   groupName: string;
//   paragraphNodeId: string;
//   selectionControl: IMessageDataMultipleChoiceSelectionProps; 
//   radio: {
//     multipleChoiceParagraphNodeRadioButtonGroupContainerId: string;
//     multipleChoiceParagraphNodeAddNewRadioButtonGrpId: string;
//     multipleChoiceCustomRadioButtonGroupClassName: string;
//     multipleChoiceRadioButtonGroupId: string;
//     multipleChoiceRadioButtonGroupName: string;
//     multipleChoiceRadioButtonGroupCollection: Array<IMultipleChoiceSelectionControlButton | undefined>;
//     multipleChoiceRadioButton: IMultipleChoiceSelectionControlButton;
//      button: {
//       id: string | undefined,
//       selectionControlButtonGroupContainerId: string | undefined, 
//       selectionControlButtonOptionNodeElementId: string | undefined;
//       selectionControlButtonOptionValue: string | undefined;
//     }
//   };
//   checkBox: {
//     multipleChoiceParagraphNodeSelectButtonGroupContainerId: string;
//     multipleChoiceParagraphNodeAddNewSelectButtonGrpId: string;
//     multipleChoiceCustomSelectButtonGroupClassName: string;
//     multipleChoiceSelectButtonGroupId: string;
//     multipleChoiceSelectButtonGroupName: string;
//     multipleChoiceSelectButtonGroupCollection: Array<IMultipleChoiceSelectButton | undefined>;
//     multipleChoiceSelectButton: IMultipleChoiceSelectButton;
//      button: {
//       id: string | undefined,
//       selectionControlButtonGroupContainerId: string | undefined, 
//       selectionControlButtonOptionNodeElementId: string | undefined;
//       selectionControlButtonOptionValue: string | undefined;
//     }
//   };
// };

// export default class MultipleChoiceParagraphNode {
//     private editor: HTMLElement | undefined;
//     private paragraphNodeId: string | undefined;
//     private multipleChoiceParagraphNodeRadioButtonGroupContainerId: string | undefined;
//     private multipleChoiceParagraphNodeSelectButtonGroupContainerId: string | undefined;
//     private multipleChoiceParagraphNodeAddNewRadioButtonGrpId: string | undefined;
//     private multipleChoiceCustomRadioButtonGroupClassName: string | undefined;
//     private multipleChoiceParagraphNodeAddNewSelectButtonGrpId: string | undefined;
//     private multipleChoiceCustomSelectButtonGroupClassName: string | undefined; 
//     private multipleChoiceParagraphNodeRadioButtonGroup: MultipleChoiceSelectionControlButtonGroup | undefined;
//     private multipleChoiceParagraphNodeSelectButtonGroup: MultipleChoiceSelectButtonGroup | undefined; 
   
//     constructor(
//         _editor: HTMLElement,
//          messageDataProps: IMessageDataMultipleChoiceParagraphNodeProps
//         // messageDataProps: IMessageDataMultipleChoiceSelectionProps
//     ) {
//         this.editor = _editor;
//         this.paragraphNodeId = messageDataProps.paragraphNodeId;
//         this.multipleChoiceParagraphNodeRadioButtonGroupContainerId = messageDataProps.radio.multipleChoiceParagraphNodeRadioButtonGroupContainerId;
//         this.multipleChoiceParagraphNodeSelectButtonGroupContainerId = messageDataProps.checkBox.multipleChoiceParagraphNodeSelectButtonGroupContainerId;
//         this.multipleChoiceParagraphNodeAddNewRadioButtonGrpId = messageDataProps.radio.multipleChoiceParagraphNodeAddNewRadioButtonGrpId;
//         this.multipleChoiceCustomRadioButtonGroupClassName = messageDataProps.radio.multipleChoiceCustomRadioButtonGroupClassName;
//         this.multipleChoiceParagraphNodeAddNewSelectButtonGrpId = messageDataProps.checkBox.multipleChoiceParagraphNodeAddNewSelectButtonGrpId;
//         this.multipleChoiceCustomSelectButtonGroupClassName = messageDataProps.checkBox.multipleChoiceCustomSelectButtonGroupClassName;
        
//         messageDataProps.radio.multipleChoiceRadioButtonGroupCollection = [];
//         this.multipleChoiceParagraphNodeRadioButtonGroup = new MultipleChoiceSelectionControlButtonGroup( messageDataProps );
        
//         messageDataProps.checkBox.multipleChoiceSelectButtonGroupCollection = [];
//         this.multipleChoiceParagraphNodeSelectButtonGroup = new MultipleChoiceSelectButtonGroup( messageDataProps ).Collection; 
//     } 

//     handleWsMessage( editor: HTMLElement, message: IMessageData ) {
//         try {
//             if ( !message ) throw Error(`MultipleChoiceParagraphNode: 
//               handleWsMessage: messageData not set.`);
    
//             if ( message.messageId === WsMessageEnum.AddNewMultipleChoiceParagraphNode ) 
//               new MultipleChoiceParagraphNode( editor, message.multipleChoiceParagraphNodeProps! ).addParagraphNode();

//         } catch ( error: any ) {
//           console.log( 'handleWsMessage', error );
//           throw error;
//         }
//     }


//     addParagraphNode() {
//         try {
//             const editor = this.editor ?? document.getElementById('editor');
//             if ( !editor ) throw Error('editor is not defined!');

//             const paragraphNode = document.createElement('p');
//             if ( !paragraphNode ) throw Error('paragraphNode is not defined!');

//             paragraphNode.id = this.paragraphNodeId!;

//             //Btn to add a new radio button grp to this paragraph node.
//             const addNewRadioButtonGrpBtn = this.handleRadioButtonGroup();
//             if ( !addNewRadioButtonGrpBtn ) throw Error('addNewRadioButtonGrpBtn is not defined!');

//             paragraphNode.appendChild( addNewRadioButtonGrpBtn );

//             //Btn to add a new select button grp to this paragraph node.
//             const addNewSelectButtonGrpBtn = this.handleSelectButtonGroup();
//             if ( !addNewRadioButtonGrpBtn ) throw Error('addNewSelectButtonGrpBtn is not defined!');

//             paragraphNode.appendChild( addNewSelectButtonGrpBtn );

//             editor.append( paragraphNode );

//             return true;
//         } catch (error) {
//             console.log('addNewParagraphNode: error', error);
//             throw error;
//         }
//     }


//     private handleRadioButtonGroup() {
//         try {
//             console.log('handleRadioButtonGroup');
//             const addNewRadioButtonGrpBtn = document.createElement('button');
//             if ( !addNewRadioButtonGrpBtn ) throw Error('addNewRadioButtonGrpBtn is not defined!');
            
//             addNewRadioButtonGrpBtn.id = this?.multipleChoiceParagraphNodeAddNewRadioButtonGrpId!;
//             addNewRadioButtonGrpBtn.setAttribute('data-testid', "multiple-choice-custom-radio-button-add");
//             addNewRadioButtonGrpBtn.classList.add( this?.multipleChoiceCustomRadioButtonGroupClassName! );
//             addNewRadioButtonGrpBtn.click = () => {
        
//                 this.addRadioButtonGroup();
//             };

//             return addNewRadioButtonGrpBtn;
//         } catch (error) {
//             console.log('error: addCustomRadioButtonGroup', error);
//             throw error;
//         }
//     }


//     private handleSelectButtonGroup() {
//         try {
//             console.log('handleSelectButtonGroup');
//             const addNewSelectButtonGrpBtn = document.createElement('button');
//             if ( !addNewSelectButtonGrpBtn ) throw Error('addNewSelectButtonGrpBtn is not defined!');

//             addNewSelectButtonGrpBtn.id = this?.multipleChoiceParagraphNodeAddNewSelectButtonGrpId!;
//             addNewSelectButtonGrpBtn.classList.add( this?.multipleChoiceCustomSelectButtonGroupClassName! );
//             addNewSelectButtonGrpBtn.click = () => {
               
//                 this.addSelectButtonGroup();  
//             };

//             return addNewSelectButtonGrpBtn;
//         } catch (error) {
//             console.log('error: addCustomSelectButtonGroup', error);
//             throw error;
//         }
//     }


//     private addRadioButtonGroup() {
//         try {
//             console.log('addCustomRadioButtonGroup');
//             console.log('customRadioButtonGroupBtn clicked');
//             const paragraphNode = document.getElementById( this?.paragraphNodeId! );
//             if ( !paragraphNode ) throw Error('paragraphNode is not defined!');

//             const radioButtonGroupContainer = document.getElementById( this.multipleChoiceParagraphNodeRadioButtonGroupContainerId! );
//             if ( !radioButtonGroupContainer ) throw Error('radioButtonGroupContainer is not defined!');

//             paragraphNode.appendChild( radioButtonGroupContainer );

//         } catch (error) {
//             console.log('error: addCustomRadioButtonGroup', error);
//             throw error;
//         }
//     }


//     private addSelectButtonGroup() {
//         try {
//             console.log('addCustomSelectButtonGroup');
//             console.log('addCustomSelectButtonGroup clicked');
//             const paragraphNode = document.getElementById( this?.paragraphNodeId! );
//             if ( !paragraphNode ) throw Error('paragraphNode is not defined!');

//             const selectButtonGroupContainer = document.getElementById( this.multipleChoiceParagraphNodeSelectButtonGroupContainerId! );
//             if ( !selectButtonGroupContainer ) throw Error('selectButtonGroupContainer is not defined!');

//             paragraphNode.appendChild( selectButtonGroupContainer );
            
//         } catch (error) {
//             console.log('error: addCustomSelectButtonGroup', error);
//             throw error;
//         }
//     }
// }