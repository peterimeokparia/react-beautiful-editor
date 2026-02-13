import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import MultipleChoiceSelectionControlButtonGroupTestHelper from './multipleChoiceSelectionControlButtonGroupTestHelper';
import '@testing-library/jest-dom';


describe('Multiple Choice Paragraph Node.', () => {
    
    beforeEach(() => {});

    afterEach(() => {
        jest.restoreAllMocks(); 
    });


    it('Test_Add_Selection_Control_Button_Container_Group', async () => { 

        const {
        
            buttonGrpContainer,
            multipleChoiceParagraphNodeProps

        } = new MultipleChoiceSelectionControlButtonGroupTestHelper()
            .arrange_Test_001_Add_A_New_Multiple_Choice_Selection_Control_Button_Group_Container();

        
        expect( buttonGrpContainer !== undefined ).toBe( true );
        expect( (buttonGrpContainer as unknown as HTMLElement)?.id ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.selectionControlButtonGroupContainerId );

    });


    it('Test_Add_Selection_Control_Button_To_Selection_Control_Group_Container', async () => { 

  
        const {
    
            multipleChoiceSelectionControlButtonGroup,
            multipleChoiceParagraphNodeProps,
            parentParagraphNode
         
        } = new MultipleChoiceSelectionControlButtonGroupTestHelper()
            .arrange_Test_001_Add_A_New_Multiple_Choice_Selection_Control_Button_Group_Container();


        const result = multipleChoiceSelectionControlButtonGroup.addSelectionControlButtonToGroupContainer( parentParagraphNode );


        expect( result !== undefined ).toBe( true );
        expect( (result as unknown as HTMLElement)?.id ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.id );

    });


    it('Test_001_Add_A_New_Multiple_Choice_Selection_Control_Button_Container_Group_Verify_ClassList', async () => { 


        const {        
  
            buttonGrpContainer,
            multipleChoiceParagraphNodeProps

        } = new MultipleChoiceSelectionControlButtonGroupTestHelper()
            .arrange_Test_001_Add_A_New_Multiple_Choice_Selection_Control_Button_Group_Container();


        expect( (buttonGrpContainer as unknown as HTMLElement)?.id ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.selectionControlButtonGroupContainerId );
        expect( (buttonGrpContainer as unknown as HTMLElement).classList[0] ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.selectionControlButtonGroupClassName );

    });


    it('Test_002_Add_Selection_Option_Button_To_A_New_Multiple_Choice_Selection_Control_Button_Container_Group', async () => { 

        const {
            
            multipleChoiceSelectionControlButtonGroup,
            multipleChoiceParagraphNodeProps,
            parentParagraphNode

        } = new MultipleChoiceSelectionControlButtonGroupTestHelper()
            .arrange_Test_001_Add_A_New_Multiple_Choice_Selection_Control_Button_Group_Container();


        const result = multipleChoiceSelectionControlButtonGroup.addSelectionControlButtonToGroupContainer(  parentParagraphNode );


        expect( result?.id ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.id );
        expect( result?.groupId ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.groupId );
        expect( result?.groupName ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.groupName );
        expect( result?.selectionControlButtonOptionValue ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.selectionControlButtonOptionValue );
        expect( result?.selectionControlButtonOptionNodeElementId ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.selectionControlButtonOptionNodeElementId );
        expect( result?.selectionControlButtonGroupContainerId ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl.button.selectionControlButtonGroupContainerId );

    });


    it('Test_003_Remove_Selection_Control_Option_Button_From_Its_Multiple_Choice_Selection_Control_Button_Container_Group', async () => { 

        const {
            
            multipleChoiceSelectionControlButtonGroup,
            multipleChoiceParagraphNodeProps,
            parentParagraphNode

        } = new MultipleChoiceSelectionControlButtonGroupTestHelper()
            .arrange_Test_001_Add_A_New_Multiple_Choice_Selection_Control_Button_Group_Container();


        const main = document.getElementById(multipleChoiceParagraphNodeProps.selectionControl.paragraphNodeId)!;
        multipleChoiceSelectionControlButtonGroup.addSelectionControlGroupContainer( main );
        const btnToRemove = multipleChoiceSelectionControlButtonGroup.addSelectionControlButtonToGroupContainer( parentParagraphNode );
        const updatedCollection = multipleChoiceSelectionControlButtonGroup.removeSelectionControlButtonFromGroupContainer( btnToRemove );
        const buttonRemoved = updatedCollection!.find(btn => btn?.id === btnToRemove?.id );


        expect( buttonRemoved === undefined ).toBe( true );
        
    });

});





