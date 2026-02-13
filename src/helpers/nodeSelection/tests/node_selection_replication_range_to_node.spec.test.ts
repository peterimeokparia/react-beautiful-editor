

import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import { cursorControlTreeWalker } from '../../nodeTraversal/treeWalker';
import { getNodesFromReplicatedRangeData, getReplicationRangeResult, serializeSelection } from '..';
import NodeSelectionTestHelper from './nodeSelectionTestHelper';


describe('Node Selection. Replicated range back to node data', () => {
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

        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });


        let nodes: Node[] | undefined;
        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);

        if ( rangeResult ) {

            nodes = getNodesFromReplicatedRangeData( rangeResult, cursorControlTreeWalker( currentParagraph!, rangeResult ) );

            if ( nodes ) {
                const replicatedNode = nodes[0];
                expect((replicatedNode.parentElement!).id).toBe( 'first-paragraph' );
                const text = `first paragraph text`; 
                expect(replicatedNode.textContent).toBe( text );
            }
        }
    });


    it('arrange_Test_002_Handle_Selection_Spanning_A_Text_Node_And_One_Span_Node', () => {

        const {
            currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_002_Handle_Selection_Spanning_A_Text_Node_And_One_Span_Node();

        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });
    

        let nodes: Node[] | undefined;
        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);

        if ( rangeResult ) {

            nodes = getNodesFromReplicatedRangeData( rangeResult, cursorControlTreeWalker( currentParagraph!, rangeResult ) );

            if ( nodes ) {

                const replicatedNode1 = nodes[0], replicatedNode2 = nodes[1];
                expect( nodes?.length ).toBe( 2 );
                expect( (replicatedNode1.parentElement!).id).toBe( 'first-paragraph' );
                expect( (replicatedNode2.parentElement!).id).toBe( 'first-span' ); 
                const node1Text = `first paragraph text`; 
                expect( replicatedNode1.textContent ).toBe( node1Text );
                const node2Text = "this";
                expect( replicatedNode2.textContent ).toBe( node2Text );
            }
        }
    });


    it('arrange_Test_003_Handle_Selection_Spanning_A_Text_Node_And_Sibling_Span_Nodes', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_003_Handle_Selection_Spanning_A_Text_Node_And_Sibling_Span_Nodes();

        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );

        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });


        let nodes: Node[] | undefined;
        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);

        if ( rangeResult ) {

            nodes = getNodesFromReplicatedRangeData( rangeResult, cursorControlTreeWalker( currentParagraph!, rangeResult ) );

            if ( nodes ) {

                const replicatedNode1 = nodes[0], replicatedNode2 = nodes[1], replicatedNode3 = nodes[2];
                expect( nodes?.length ).toBe( 3 );
                expect( (replicatedNode1.parentElement!).id).toBe( 'first-paragraph' );
                expect( (replicatedNode2.parentElement!).id).toBe( 'first-span' );
                expect( (replicatedNode3.parentElement!).id).toBe( 'sibling-span' );
                const node1Text = `first paragraph text`; 
                expect( replicatedNode1.textContent ).toBe( node1Text );
                const node2Text = "this is the first span node";
                expect( replicatedNode2.textContent ).toBe( node2Text );
                const node3Text = "this is the sibling"; 
                expect( replicatedNode3.textContent ).toBe( node3Text );
            }
        }
    });


    it('arrange_Test_004_Handle_Selection_Spanning_A_TextNode_And_Nested_Span_Nodes', () => {

        const {
        currentParagraph
        } = new NodeSelectionTestHelper().arrange_Test_004_Handle_Selection_Spanning_A_TextNode_And_Nested_Span_Nodes();

        const selection = document.getSelection()!;
        const serializedData = serializeSelection( selection, currentParagraph! );


        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => setNewRange!),
            writable: true
        });
 
   
        let nodes: Node[] | undefined;
        const rangeResult = getReplicationRangeResult(serializedData, currentParagraph!);

        if ( rangeResult ) {

            nodes = getNodesFromReplicatedRangeData( rangeResult, cursorControlTreeWalker( currentParagraph!, rangeResult ) );

            if ( nodes ) {

                const replicatedNode1 = nodes[0], replicatedNode2 = nodes[1], replicatedNode3 = nodes[2];
                expect( nodes?.length ).toBe( 3 );
                expect( (replicatedNode1.parentElement!).id).toBe( 'first-paragraph' );
                expect( (replicatedNode2.parentElement!).id).toBe( 'first-span' );
                expect( (replicatedNode3.parentElement!).id).toBe( 'nested-span' );
                const node1Text = `first paragraph text`; 
                expect( replicatedNode1.textContent ).toBe( node1Text );
                const node2Text = "this is the first span";
                expect( replicatedNode2.textContent ).toBe( node2Text );
                const node3Text = "this is the nested span"; 
                expect( replicatedNode3.textContent ).toBe( node3Text );
            }
        }

    });

});