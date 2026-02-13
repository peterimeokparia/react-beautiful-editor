import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import { serializeSelection } from '..';
import NodeSelectionTestHelper from './nodeSelectionTestHelper';
import * as myNodeTraversalModule from '../../nodeTraversal';

describe('Node Selection. Serialize node data', () => {
  let editableDiv: HTMLElement;

    beforeEach(() => {  
        // Set up a simple DOM structure
        document.body.innerHTML = `
        <div data-testid="editable-div" id="test-div" contenteditable="true">
        </div>
        `;
        
        editableDiv = getByTestId(document.body, 'editable-div');
        const paragraphNode = document.createElement('p');
        paragraphNode.id = 'first-paragraph';
        editableDiv.appendChild(paragraphNode);

        NodeSelectionTestHelper.testFixture( paragraphNode, 0, paragraphNode, 0 );
    });

    afterEach(() => {
        // Clean up the DOM after each test
        document.body.removeChild(editableDiv);
    });


    it('arrange_Test_001_Handle_Selection_Spanning_One_Text_Node', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_001_Handle_Selection_Spanning_One_Text_Node();

        const mockSpyGetPathTo = jest.spyOn(myNodeTraversalModule, 'getPathTo');
        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[0]).toBe(0);
        expect(serializedData.endPath[0]).toBe(0);
        expect(serializedData.startOffset).toBe(0);
        expect(serializedData.endOffset).toBe(currentParagraph?.textContent?.length);

    });


    it('arrange_Test_002_Handle_Selection_Spanning_A_Text_Node_And_One_Span_Node', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_002_Handle_Selection_Spanning_A_Text_Node_And_One_Span_Node();

        const mockSpyGetPathTo = jest.spyOn(myNodeTraversalModule, 'getPathTo');
        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[0]).toBe(0);
        expect(serializedData.endPath[0]).toBe(1);
        expect(serializedData.startOffset).toBe(0);
        expect(serializedData.endOffset).toBe(4);

    });



    it('arrange_Test_003_Handle_Selection_Spanning_A_Text_Node_And_Sibling_Span_Nodes', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_003_Handle_Selection_Spanning_A_Text_Node_And_Sibling_Span_Nodes();

        const mockSpyGetPathTo = jest.spyOn(myNodeTraversalModule, 'getPathTo');
        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[0]).toBe(0);
        expect(serializedData.endPath[0]).toBe(2);
        expect(serializedData.startOffset).toBe(0);
        expect(serializedData.endOffset).toBe(19);

    });


    it('arrange_Test_004_Handle_Selection_Spanning_A_TextNode_And_Nested_Span_Nodes', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_004_Handle_Selection_Spanning_A_TextNode_And_Nested_Span_Nodes();

        const mockSpyGetPathTo = jest.spyOn(myNodeTraversalModule, 'getPathTo');
        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[0]).toBe(0);
        expect(serializedData.endPath[0]).toBe(1);
        expect(serializedData.startOffset).toBe(0);
        expect(serializedData.endOffset).toBe(23);

    });


});