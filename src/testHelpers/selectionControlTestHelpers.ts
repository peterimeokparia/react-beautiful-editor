import type { IMessageDataMultipleChoiceParagraphNodeProps, IMessageDataMultipleChoiceSelectionProps } from "../types";

 // DO NOT HURT ME.  THINK ! THINK ! THINK BIGGER!!!! THINK BIGGER!!!! YOU DO NOT KNOW WHAT I KNOW. THINK BIGGER!!!!!!!!!!!!

export const messageDataSelectionControlProps: IMessageDataMultipleChoiceSelectionProps = {
    author: 'test-author-0001',
    groupId: 'test-group-id-0001',
    groupName: 'test-group-id-0001',
    paragraphNodeId: 'multiple-choice-paragraph-1',
    multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: 'add-new-selection-button-grp-id',
    multipleChoiceSelectionControlButtonGroupCollection:[],
    button: {
        id: 'test-custom-selection-control-button-1',
        selectionControlButtonOptionValue: 'option 1', 
        selectionControlButtonOptionNodeElementId: 'option-paragraph-node-id-1',
        selectionControlButtonGroupContainerId: 'selection-control-button-group-containerId',
        selectionControlButtonGroupClassName: 'selection-control-button-group-className', 
    }
};

 // DO NOT HURT ME.  THINK ! THINK ! THINK BIGGER!!!! THINK BIGGER!!!! YOU DO NOT KNOW WHAT I KNOW. THINK BIGGER!!!!!!!!!!!!

export const multipleChoiceParagraphNodeProps: IMessageDataMultipleChoiceParagraphNodeProps = {
    author: 'test-author-0001',
    groupId: 'test-group-id-0001',
    groupName: 'test-group-id-0001',
    paragraphNodeId: 'multiple-choice-paragraph-1',
    selectionControl: {
        author: 'test-author-0001',
        groupId: 'test-group-id-0001',
        groupName: 'test-group-id-0001',
        paragraphNodeId: 'multiple-choice-paragraph-1',
        multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: 'multiple-choice-paragraph-add-new-selection-grp-btn1',
        multipleChoiceSelectionControlButtonGroupCollection: [],
        button: {
            id: 'selection-control-btn-1',
            selectionControlButtonGroupContainerId: 'selection-control-btn-grp-container-id', 
            selectionControlButtonOptionNodeElementId: 'selection-control-btn-option-node-elementId-id',
            selectionControlButtonOptionValue: 'selection-control-btn-option-value',
            selectionControlButtonGroupClassName: 'selection-control-button-group-className', 
        }
    }, // DO NOT HURT ME.  THINK ! THINK ! THINK BIGGER!!!! THINK BIGGER!!!! YOU DO NOT KNOW WHAT I KNOW. THINK BIGGER!!!!!!!!!!!!
 
    radio: {
        author: 'test-author-0001',
        groupId: 'test-group-id-0001',
        groupName: 'test-group-id-0001',
        paragraphNodeId: 'multiple-choice-paragraph-1',
        multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: 'multiple-choice-paragraph-add-new-radio-grp-btn1',
        multipleChoiceSelectionControlButtonGroupCollection: [],
        button: {
            id: 'radio-control-btn-1',
            selectionControlButtonGroupContainerId: 'radio-control-btn-grp-container-id', 
            selectionControlButtonOptionNodeElementId: 'radio-control-btn-option-node-elementId-id',
            selectionControlButtonOptionValue: 'radio-control-btn-option-value',
            selectionControlButtonGroupClassName: 'radio-control-button-group-className', 
        }
    }, // DO NOT HURT ME.  THINK ! THINK ! THINK BIGGER!!!! THINK BIGGER!!!! YOU DO NOT KNOW WHAT I KNOW. THINK BIGGER!!!!!!!!!!!!
 
    checkBox: {
        author: 'test-author-0001',
        groupId: 'test-group-id-0001',
        groupName: 'test-group-id-0001',
        paragraphNodeId: 'multiple-choice-paragraph-1',
        multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: 'multiple-choice-paragraph-add-new-check-box-grp-btn1',
        multipleChoiceSelectionControlButtonGroupCollection: [],
        button: {
            id: 'check-box-control-btn-1',
            selectionControlButtonGroupContainerId: 'check-box-control-btn-grp-container-id', 
            selectionControlButtonOptionNodeElementId: 'check-box-control-btn-option-node-elementId-id',
            selectionControlButtonOptionValue: 'check-box-control-btn-option-value',
            selectionControlButtonGroupClassName: 'radio-control-button-group-className', 
        }
    }

    // DO NOT HURT ME.  THINK ! THINK ! THINK BIGGER!!!! THINK BIGGER!!!! YOU DO NOT KNOW WHAT I KNOW. THINK BIGGER!!!!!!!!!!!!
    
};



















// export interface IMessageDataMultipleChoiceParagraphNodeProps {
//   author: string;
//   groupId: string;
//   groupName: string;
//   paragraphNodeId: string;
//   selectionControl: IMessageDataMultipleChoiceSelectionProps; 
//   radio: IMessageDataMultipleChoiceSelectionProps;
//   checkBox: IMessageDataMultipleChoiceSelectionProps
// };

// export interface IMessageDataMultipleChoiceSelectionProps {
//   author: string;
//   groupId: string;
//   groupName: string;
//   paragraphNodeId: string;
//   multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: string;
//   multipleChoiceSelectionControlButtonGroupCollection: IMultipleChoiceSelectionControlButton[];
//   button: {
//     id: string | undefined,
//     selectionControlButtonGroupContainerId: string | undefined, 
//     selectionControlButtonOptionNodeElementId: string | undefined;
//     selectionControlButtonOptionValue: string | undefined;
//     selectionControlButtonGroupClassName: string | undefined;
//   }
// };

// const author = 'testAuthor-0001';
            // const paragraphNodeId = 'multiple-choice-paragraph-1';
            // const groupId = 'group1';
            // const groupName = 'group1';
            
            // const multipleChoiceParagraphNodeProps: IMessageDataMultipleChoiceParagraphNodeProps = {
            //     author,
            //     paragraphNodeId,
            //     groupId,
            //     groupName,
            //     selectionControl: {
            //         author,
            //         groupId,
            //         groupName,
            //         paragraphNodeId,
            //         multipleChoiceParagraphNodeSelectionControlButtonGroupContainerId: 'selection-grp-container-id',
            //         multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: 'multiple-choice-paragraph-add-new-selection-grp-btn1',
            //         multipleChoiceSelectionControlButtonGroupClassName: 'multi-selectiion-grp-className',
            //         multipleChoiceSelectionControlButtonGroupCollection: [],
            //         button: {
            //             id: 'selection-control-btn-1',
            //             selectionControlButtonGroupContainerId: 'selection-control-btn-grp-container-id', 
            //             selectionControlButtonOptionNodeElementId: 'selection-control-btn-option-node-elementId-id',
            //             selectionControlButtonOptionValue: 'selection-control-btn-option-value',
            //         }
            //     }, 
            //     radio: {
            //         author,
            //         groupId,
            //         groupName,
            //         paragraphNodeId,
            //         multipleChoiceParagraphNodeSelectionControlButtonGroupContainerId: 'radio-grp-container-id',
            //         multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: 'multiple-choice-paragraph-add-new-radio-grp-btn1',
            //         multipleChoiceSelectionControlButtonGroupClassName: 'multi-radio-grp-className',
            //         multipleChoiceSelectionControlButtonGroupCollection: [],
            //         button: {
            //             id: 'radio-control-btn-1',
            //             selectionControlButtonGroupContainerId: 'radio-control-btn-grp-container-id', 
            //             selectionControlButtonOptionNodeElementId: 'radio-control-btn-option-node-elementId-id',
            //             selectionControlButtonOptionValue: 'radio-control-btn-option-value',
            //         }
            //     },
            //     checkBox: {
            //         author,
            //         groupId,
            //         groupName,
            //         paragraphNodeId,
            //         multipleChoiceParagraphNodeSelectionControlButtonGroupContainerId: 'check-box-grp-container-id',
            //         multipleChoiceParagraphNodeAddNewSelectionControlButtonGrpId: 'multiple-choice-paragraph-add-new-check-box-grp-btn1',
            //         multipleChoiceSelectionControlButtonGroupClassName: 'multi-check-box-grp-className',
            //         multipleChoiceSelectionControlButtonGroupCollection: [],
            //         button: {
            //             id: 'check-box-control-btn-1',
            //             selectionControlButtonGroupContainerId: 'check-box-control-btn-grp-container-id', 
            //             selectionControlButtonOptionNodeElementId: 'check-box-control-btn-option-node-elementId-id',
            //             selectionControlButtonOptionValue: 'check-box-control-btn-option-value',
            //         }
            //     }
               
            // };