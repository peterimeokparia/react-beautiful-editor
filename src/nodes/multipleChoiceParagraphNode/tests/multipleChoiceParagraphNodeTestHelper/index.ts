import type { IMessageData } from "../../../../types";
import { WsMessageEnum } from "../../../../enums";
import { getByTestId } from "@testing-library/dom";
import { multipleChoiceParagraphNodeProps } from "../../../../testHelpers/selectionControlTestHelpers";
import DomNodeSelectionTestHelper from "../../../../testHelpers/domNodeSelectionTestHelper";
import MultipleChoiceParagraphNode from "../..";

export default class MultipleChoiceParagraphNodeTestHelper extends DomNodeSelectionTestHelper {
    constructor() {
        super()
    }
    
    arrange_Test_001_Add_A_New_Multiple_Choice_Paragraph() {
        try {
            document.body.innerHTML = `
                <div data-testid="editable-div" id="editor" contenteditable="true"/>
            `;

            const editableDiv = getByTestId(document.body, 'editable-div');

            const messageData: IMessageData = {
                messageId: WsMessageEnum.AddNewMultipleChoiceParagraphNode,
                multipleChoiceParagraphNodeProps
            };

            const multipleChoiceParagraphNode = new MultipleChoiceParagraphNode();

            multipleChoiceParagraphNode.handleWsMessage( editableDiv, messageData );
   
            return {

                editor: editableDiv, 
                messageData,
                document,
                multipleChoiceParagraphNode,
                multipleChoiceParagraphNodeProps
            }

        } catch (error) {
            console.log('arrange_Test_001_Add_A_New_Multiple_Choice_Paragraph', error);
            throw error;
        }
    }


      arrange_Test_002_Add_A_New_Multiple_Choice_Paragraph_Radio_Button_Group_To_Parent_Paragraph(){
        try {

            const {  multipleChoiceParagraphNodeProps, document } = this.arrange_Test_001_Add_A_New_Multiple_Choice_Paragraph();

            const editableDiv = getByTestId(document.body, 'editable-div');

            const messageData: IMessageData = {
                messageId: WsMessageEnum.AddNewMultipleChoiceParagraphNode,
                multipleChoiceParagraphNodeProps
            };

            const multipleChoiceParagraphNode = new MultipleChoiceParagraphNode();

            multipleChoiceParagraphNode.handleWsMessage( editableDiv, messageData );
   
            const mockHandleRadioButtonGroup = jest.spyOn( multipleChoiceParagraphNode, 'addButtonGroupContainer' as any );

            return {

                editor: editableDiv, 
                messageData,
                document,
                multipleChoiceParagraphNodeProps,
                mockHandleRadioButtonGroup,
                multipleChoiceParagraphNode
            }

        } catch (error) {
            console.log('arrange_Test_001_Add_A_New_Multiple_Choice_Paragraph', error);
            throw error;
        }
    }
    
}