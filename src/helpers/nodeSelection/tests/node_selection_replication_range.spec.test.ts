import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import { getReplicationRangeResult, serializeSelection } from '..';
import NodeSelectionTestHelper from './nodeSelectionTestHelper';
import * as myNodeTraversalModule from '../../nodeTraversal';

describe('Node Selection. Node replication data', () => {
    let editableDiv: HTMLElement;
    let setNewRange : Range | undefined = document.createRange();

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

        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });

        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);
        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[0]).toBe(0);
        expect(serializedData.endPath[0]).toBe(0);

        const rangeStartContainer = (rangeResult.startContainer.parentElement as unknown as HTMLElement);
        const rangeEndContainer = (rangeResult.endContainer.parentElement as unknown as HTMLElement);
        expect((rangeStartContainer).id).toBe('first-paragraph');
        expect((rangeEndContainer).id).toBe('first-paragraph');
        expect(rangeResult.startOffset).toBe(0);

        const text = `first paragraph text`;
        expect(rangeResult.endOffset).toBe(text?.length!);
    });


    it('arrange_Test_002_Handle_Selection_Spanning_A_Text_Node_And_One_Span_Node', () => {

        const {
            currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_002_Handle_Selection_Spanning_A_Text_Node_And_One_Span_Node();

        const mockSpyGetPathTo = jest.spyOn(myNodeTraversalModule, 'getPathTo');
        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });
    
        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);

        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[0]).toBe(0);
        expect(serializedData.endPath[0]).toBe(1);

        const rangeStartContainer = (rangeResult.startContainer.parentElement as unknown as HTMLElement);
        const rangeEndContainer = (rangeResult.endContainer.parentElement as unknown as HTMLElement);

        expect((rangeStartContainer).id).toBe('first-paragraph');
        expect((rangeEndContainer).id).toBe('first-span');
        expect(rangeResult.startOffset).toBe(serializedData.startOffset);
        expect(rangeResult.endOffset).toBe(serializedData.endOffset);

        const rangeToString = `first paragraph textthis`;
        expect(rangeResult.toString()).toBe(rangeToString);
    });


    it('arrange_Test_003_Handle_Selection_Spanning_A_Text_Node_And_Sibling_Span_Nodes', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_003_Handle_Selection_Spanning_A_Text_Node_And_Sibling_Span_Nodes();

        const mockSpyGetPathTo = jest.spyOn(myNodeTraversalModule, 'getPathTo');
        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });
    
        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);

        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[serializedData.startPath.length-1]).toBe(0);
        expect(serializedData.endPath[serializedData.endPath.length-1]).toBe(2);

        const rangeStartContainer = (rangeResult.startContainer.parentElement as unknown as HTMLElement);
        const rangeEndContainer = (rangeResult.endContainer.parentElement as unknown as HTMLElement);
        expect((rangeStartContainer).id).toBe('first-paragraph');
        expect((rangeEndContainer).id).toBe('sibling-span');
        expect(rangeResult.startOffset).toBe(serializedData.startOffset);
        expect(rangeResult.endOffset).toBe(serializedData.endOffset);

        const rangeToString = `first paragraph textthis is the first span nodethis is the sibling`;
        expect(rangeResult.toString()).toBe(rangeToString);
    });


    it('arrange_Test_004_Handle_Selection_Spanning_A_TextNode_And_Nested_Span_Nodes', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_004_Handle_Selection_Spanning_A_TextNode_And_Nested_Span_Nodes();

        const mockSpyGetPathTo = jest.spyOn(myNodeTraversalModule, 'getPathTo');
        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });
 
        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);
        expect(mockSpyGetPathTo).toHaveBeenCalled();
        expect(serializedData.startPath[serializedData.startPath.length-1]).toBe(0);
        expect(serializedData.endPath[0]).toBe(1);
        expect(serializedData.endPath[1]).toBe(1); 
        expect(serializedData.endPath[serializedData.endPath.length-1]).toBe(1);

        const rangeStartContainer = (rangeResult.startContainer.parentElement as unknown as HTMLElement);
        const rangeEndContainer = (rangeResult.endContainer.parentElement as unknown as HTMLElement);
        expect((rangeStartContainer).id).toBe('first-paragraph');
        expect((rangeEndContainer).id).toBe('nested-span');
        expect(rangeResult.startOffset).toBe(serializedData.startOffset);
        expect(rangeResult.endOffset).toBe(serializedData.endOffset);

        const rangeToString = `first paragraph textthis is the first spanthis is the nested span`;
        expect(rangeResult.toString()).toBe(rangeToString);
    });

});