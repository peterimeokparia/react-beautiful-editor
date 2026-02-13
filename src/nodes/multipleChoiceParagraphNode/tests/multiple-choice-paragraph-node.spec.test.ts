import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import MultipleChoiceParagraphNodeTestHelper from './multipleChoiceParagraphNodeTestHelper';
import '@testing-library/jest-dom';


describe('Multiple Choice Paragraph Node.', () => {
    
    beforeEach(() => {  
    });

    afterEach(() => {
        jest.restoreAllMocks(); 
    });


    it('Test_001_Add_A_New_Multiple_Choice_Paragraph', async () => { 

        const {
            
            messageData,
            document,
            multipleChoiceParagraphNode,
            multipleChoiceParagraphNodeProps
            
        } = new MultipleChoiceParagraphNodeTestHelper()
            .arrange_Test_001_Add_A_New_Multiple_Choice_Paragraph();


        multipleChoiceParagraphNode.addParagraphNode( multipleChoiceParagraphNodeProps );


        const props = messageData?.multipleChoiceParagraphNodeProps!;
        const multipleChoiceParagraphNodeOne = document?.getElementById( props?.paragraphNodeId );
        expect( (multipleChoiceParagraphNodeOne)?.id === props?.paragraphNodeId )
            .toBe( true );

    });


    it.skip('Test_002_Add_A_Button_To_Add_New_Multiple_Choice_Paragraph_Radio_Button_To__Parent_Paragraph_Radio_Btn_Group_Container', async () => { 

        const {
 
            multipleChoiceParagraphNode,
            document,
            multipleChoiceParagraphNodeProps

        } = new MultipleChoiceParagraphNodeTestHelper()
            .arrange_Test_002_Add_A_New_Multiple_Choice_Paragraph_Radio_Button_Group_To_Parent_Paragraph();


        multipleChoiceParagraphNode.addParagraphNode( multipleChoiceParagraphNodeProps );

  
        const addNewButton = multipleChoiceParagraphNodeProps.radio!.multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId;
        const addNewButtonExists = document.getElementById(addNewButton);

        if ( addNewButtonExists ) {

            addNewButtonExists.click();
        }

        const buttonGroupContainerId = `${multipleChoiceParagraphNodeProps?.radio?.multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId}`;
        expect(document.getElementById(buttonGroupContainerId)?.id).toStrictEqual( buttonGroupContainerId );

        expect(document.getElementById(multipleChoiceParagraphNodeProps?.paragraphNodeId)?.id)
            .toStrictEqual( multipleChoiceParagraphNodeProps?.paragraphNodeId );

        const addNewGrpContainerButtonId = `${multipleChoiceParagraphNodeProps.radio!.multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId}`;
        expect(document.getElementById(addNewGrpContainerButtonId)!.id)
            .toStrictEqual( addNewGrpContainerButtonId );

        const mainParagraphNode = document.getElementById( multipleChoiceParagraphNodeProps?.paragraphNodeId );
        const button1 = ((mainParagraphNode?.childNodes[0] as unknown as HTMLElement)?.childNodes[1] as unknown as HTMLElement );
        expect(button1?.id).toStrictEqual( multipleChoiceParagraphNodeProps?.radio?.button?.id );

    });


    it('Test_002_Add_A_New_Input_Button_To_The_Radio_Button_Grp_Collection', async () => { 

        const {
 
            multipleChoiceParagraphNode,
            document,
            multipleChoiceParagraphNodeProps

        } = new MultipleChoiceParagraphNodeTestHelper()
            .arrange_Test_002_Add_A_New_Multiple_Choice_Paragraph_Radio_Button_Group_To_Parent_Paragraph();


        
        multipleChoiceParagraphNode.addParagraphNode( multipleChoiceParagraphNodeProps );
        

        const addNewButton = multipleChoiceParagraphNodeProps.radio!.multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId;
        const addNewButtonExists = document.getElementById(addNewButton);
        if ( addNewButtonExists ) {

            addNewButtonExists.click();
        }

        const buttonCollection = multipleChoiceParagraphNodeProps?.radio!.multipleChoiceSelectionControlButtonGroupCollection;
        expect(buttonCollection?.length).toStrictEqual( 1 );

        const btnProp = multipleChoiceParagraphNodeProps?.radio;
        const savedButton = buttonCollection[0];
        expect(savedButton?.id).toStrictEqual( btnProp?.button?.id );
        expect(savedButton?.selectionControlButtonGroupContainerId).toStrictEqual( btnProp?.button?.selectionControlButtonGroupContainerId );
        expect(savedButton?.groupId).toStrictEqual( btnProp?.groupId );
        expect(savedButton?.groupName).toStrictEqual( btnProp?.groupName );
        expect(savedButton?.selectionControlButtonOptionNodeElementId).toStrictEqual( btnProp?.button?.selectionControlButtonOptionNodeElementId );
        expect(savedButton?.selectionControlButtonOptionValue).toStrictEqual( btnProp?.button?.selectionControlButtonOptionValue );

    });

 });





