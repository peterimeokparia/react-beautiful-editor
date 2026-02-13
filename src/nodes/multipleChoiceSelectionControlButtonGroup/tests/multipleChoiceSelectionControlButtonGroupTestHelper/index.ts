import type { IMessageData } from "../../../../types";
import { WsMessageEnum } from "../../../../enums";
import { getByTestId } from "@testing-library/dom";
import { multipleChoiceParagraphNodeProps } from "../../../../testHelpers/selectionControlTestHelpers";
import DomNodeSelectionTestHelper from "../../../../testHelpers/domNodeSelectionTestHelper";
import MultipleChoiceSelectionControlButtonGroup from "../..";
import MultipleChoiceSelectionControlButton from "../../../multipleChoiceSelectionControlButton";


export default class MultipleChoiceSelectionControlButtonGroupTestHelper extends DomNodeSelectionTestHelper {

    constructor() {
        super()
    }

    arrange_Test_001_Add_A_New_Multiple_Choice_Selection_Control_Button_Group_Container() {
        try {
            document.body.innerHTML = `
                <div data-testid="editable-div" id="test-div" contenteditable="true">
                    <p id="multiple-choice-paragraph-1" />
                </div>
            `;
          
            const editableDiv = getByTestId(document.body, 'editable-div');
            const author = 'test-radio-grp-author-0001';
            const paragraphNodeId = 'multiple-choice-paragraph-1';


            const parentParagraphNode = document.getElementById( paragraphNodeId )!;

            const multipleChoiceSelectionControlButtonGroup = new MultipleChoiceSelectionControlButtonGroup( multipleChoiceParagraphNodeProps.selectionControl );
            
            const buttonGrpContainer = multipleChoiceSelectionControlButtonGroup.addSelectionControlGroupContainer( parentParagraphNode );

            const selectionControlButton1 = new MultipleChoiceSelectionControlButton( multipleChoiceParagraphNodeProps.selectionControl );

            selectionControlButton1.getButton( parentParagraphNode );
    
            const multipleChoiceSelectionControlButtonGroupCollection = [ selectionControlButton1.Button ]; 
    
            let tempMessageDataProps = { ...multipleChoiceParagraphNodeProps.selectionControl };
    
            tempMessageDataProps = { ...tempMessageDataProps, 
                multipleChoiceSelectionControlButtonGroupCollection: multipleChoiceSelectionControlButtonGroupCollection
            }; 

            const mockAddSelectionControlButtonGroup = jest.spyOn(multipleChoiceSelectionControlButtonGroup, 'addNewSelectionControlButtonToGroup' as any)

            const messageData: IMessageData = {
                messageId: WsMessageEnum.AddNewMultipleChoiceRadioButtonGroup,
                ...multipleChoiceParagraphNodeProps.selectionControl
            };

            return {

                editor: editableDiv, 
                author, 
                messageData,
                document,
                paragraphNodeId,
                mockAddRadioButtonGroup: mockAddSelectionControlButtonGroup,
                multipleChoiceSelectionControlButtonGroup,
                selectionControlButton1,
                messageDataProp: tempMessageDataProps,
                multipleChoiceParagraphNodeProps,
                buttonGrpContainer,
                parentParagraphNode

            }

        } catch (error) {
            console.log('', error);
            throw error;
        }
    }

    
}