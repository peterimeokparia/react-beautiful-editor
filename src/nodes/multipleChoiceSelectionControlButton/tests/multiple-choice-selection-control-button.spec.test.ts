import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { multipleChoiceParagraphNodeProps } from '../../../testHelpers/selectionControlTestHelpers';
import MultipleChoiceSelectionControlButton from '..';
import multipleChoiceSelectionControlButtonGroup from '../../multipleChoiceSelectionControlButtonGroup';
import '@testing-library/jest-dom';


describe('Multiple Choice Selection Control Button.', () => {
    
    beforeEach(() => {  
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });


    it('Test_001_Create_A_New_Multiple_Choice_Selection_Control_Button', async () => { 
        
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true"/>
        `;

        const mainParentParagraphNodeId = multipleChoiceParagraphNodeProps.paragraphNodeId;
        const mainParentParagraphNode = document.createElement( mainParentParagraphNodeId );
        mainParentParagraphNode.id = mainParentParagraphNodeId;

        const multipleChoiceButtonContainerGrp = new multipleChoiceSelectionControlButtonGroup( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceButtonContainerGrp.addSelectionControlGroupContainer( mainParentParagraphNode );       
        
        const multipleChoiceSelectionControlButton = new MultipleChoiceSelectionControlButton( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceSelectionControlButton.getButton( mainParentParagraphNode );
        const newMultipleChoiceSelectionControlButton = multipleChoiceSelectionControlButton.Button;

        expect( newMultipleChoiceSelectionControlButton.groupId ).toStrictEqual( multipleChoiceParagraphNodeProps?.groupId );
        expect( newMultipleChoiceSelectionControlButton.groupName ).toStrictEqual( multipleChoiceParagraphNodeProps?.groupName );
        expect( newMultipleChoiceSelectionControlButton.selectionControlButtonOptionValue ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl?.button.selectionControlButtonOptionValue );
        expect( newMultipleChoiceSelectionControlButton.selectionControlButtonOptionNodeElementId ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl?.button.selectionControlButtonOptionNodeElementId );
        expect( newMultipleChoiceSelectionControlButton.id ).toStrictEqual( multipleChoiceParagraphNodeProps.selectionControl?.button?.id );

    });


    it('Test_002_Add_A_New_Multiple_Choice_Selection_Control_Button_To_Multiple_Choice_Selection_Control_Group_Collection', async () => { 
        
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true"/>
        `;

        const mainParentParagraphNodeId = multipleChoiceParagraphNodeProps.paragraphNodeId;
        const mainParentParagraphNode = document.createElement( mainParentParagraphNodeId );
        mainParentParagraphNode.id = mainParentParagraphNodeId;

        const multipleChoiceButtonContainerGrp = new multipleChoiceSelectionControlButtonGroup( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceButtonContainerGrp.addSelectionControlGroupContainer( mainParentParagraphNode );        
        const multipleChoiceSelectionControlButton = new MultipleChoiceSelectionControlButton( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceSelectionControlButton.getButton( mainParentParagraphNode );
        const newButtonCreated = multipleChoiceSelectionControlButton.Button;
        multipleChoiceSelectionControlButton.addButton( newButtonCreated );

        const savedButtonCollection = multipleChoiceParagraphNodeProps.selectionControl.multipleChoiceSelectionControlButtonGroupCollection;
        const savedButton =  savedButtonCollection.find(btn => btn!.id === multipleChoiceParagraphNodeProps.selectionControl?.button?.id);
    
        expect( multipleChoiceSelectionControlButton !== undefined  ).toBe( true );
        expect( savedButton !== undefined  ).toBe( true );
        expect( savedButtonCollection.length ).toStrictEqual( 1 );
        expect( savedButtonCollection[0]!.id ).toStrictEqual( newButtonCreated?.id );
        expect( savedButtonCollection[0]!.groupId ).toStrictEqual( newButtonCreated?.groupId );
        expect( savedButtonCollection[0]!.groupName ).toStrictEqual( newButtonCreated?.groupName );
        expect( savedButtonCollection[0]!.selectionControlButtonGroupContainerId ).toStrictEqual( newButtonCreated?.selectionControlButtonGroupContainerId );
        expect( savedButtonCollection[0]!.selectionControlButtonOptionNodeElementId ).toStrictEqual( newButtonCreated?.selectionControlButtonOptionNodeElementId );
        expect( savedButtonCollection[0]!.selectionControlButtonOptionValue ).toStrictEqual( newButtonCreated?.selectionControlButtonOptionValue );

    });


    it('Test_003_Remove_An_Existing_Multiple_Choice_Selection_Control_Button_From_The_Multiple_Choice_Selection_Control_Group_Collection', async () => { 
        
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true"/>
        `;

        const mainParentParagraphNodeId = multipleChoiceParagraphNodeProps.paragraphNodeId;
        const mainParentParagraphNode = document.createElement( mainParentParagraphNodeId );
        mainParentParagraphNode.id = mainParentParagraphNodeId;

        const multipleChoiceButtonContainerGrp = new multipleChoiceSelectionControlButtonGroup( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceButtonContainerGrp.addSelectionControlGroupContainer( mainParentParagraphNode );        
        const multipleChoiceSelectionControlButton = new MultipleChoiceSelectionControlButton( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceSelectionControlButton.getButton( mainParentParagraphNode );
        const savedButtonCollection = multipleChoiceParagraphNodeProps.selectionControl.multipleChoiceSelectionControlButtonGroupCollection;
        const button = multipleChoiceSelectionControlButton.Button;
        multipleChoiceSelectionControlButton.deleteButton( button );
        const result = savedButtonCollection.find( btn => btn?.id === button?.id );
    
        expect( result === undefined  ).toBe( true );
    });


    it('Test_004_Update_An_Existing_Multiple_Choice_Selection_Control_Button', async () => { 
        
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true" />
        `;

        const mainParentParagraphNodeId = multipleChoiceParagraphNodeProps.paragraphNodeId;
        const mainParentParagraphNode = document.createElement( mainParentParagraphNodeId );
        mainParentParagraphNode.id = mainParentParagraphNodeId;

        const multipleChoiceButtonContainerGrp = new multipleChoiceSelectionControlButtonGroup( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceButtonContainerGrp.addSelectionControlGroupContainer( mainParentParagraphNode );        
        const multipleChoiceSelectionControlButton = new MultipleChoiceSelectionControlButton( multipleChoiceParagraphNodeProps.selectionControl );
        multipleChoiceSelectionControlButton.getButton( mainParentParagraphNode );
        const selectionControlButton = multipleChoiceSelectionControlButton.Button;


        const buttonWithUpdates = { 
            ...selectionControlButton, 
            selectionControlButtonOptionValue: 'updated-Option'
        };
        
        multipleChoiceSelectionControlButton.saveButton( selectionControlButton,  buttonWithUpdates );

        const savedButtonCollection = multipleChoiceParagraphNodeProps.selectionControl.multipleChoiceSelectionControlButtonGroupCollection;
        const savedButton =  savedButtonCollection.find(btn => btn!.id === multipleChoiceParagraphNodeProps.selectionControl?.button?.id);
    
        expect( multipleChoiceSelectionControlButton !== undefined  ).toBe( true );
        expect( savedButton !== undefined  ).toBe( true );
        expect( savedButtonCollection.length ).toStrictEqual( 1 );
        expect( savedButtonCollection[0]!.id ).toStrictEqual( buttonWithUpdates?.id );
        expect( savedButtonCollection[0]!.groupId ).toStrictEqual( buttonWithUpdates?.groupId );
        expect( savedButtonCollection[0]!.groupName ).toStrictEqual( buttonWithUpdates?.groupName );
        expect( savedButtonCollection[0]!.selectionControlButtonGroupContainerId ).toStrictEqual( buttonWithUpdates?.selectionControlButtonGroupContainerId );
        expect( savedButtonCollection[0]!.selectionControlButtonOptionNodeElementId ).toStrictEqual( buttonWithUpdates?.selectionControlButtonOptionNodeElementId );
        expect( savedButtonCollection[0]!.selectionControlButtonOptionValue ).toStrictEqual( buttonWithUpdates?.selectionControlButtonOptionValue );

    });

});





