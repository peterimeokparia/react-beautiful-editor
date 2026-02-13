import { it, describe, beforeEach, expect, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import { getNodeIdByNodeName } from '..';
import GetNodeByTestHelper from './getNodeByTestHelper';
import DomTraversalTestHelper from './domTraversalTestHelper';


describe('Traversing the dom: getNodeIdByNodeName', () => {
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

    DomTraversalTestHelper.testFixture( paragraphNode, 0, paragraphNode, 0 );
  });

  afterEach(() => {
    // Clean up the DOM after each test
    document.body.removeChild(editableDiv);
  });

  it('001_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_Text_Node.', () => {

    const {
        currentParagraph
    } = new GetNodeByTestHelper().arrange_Test_001_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_Text_Node();
      
    const paragraphNodeId = getNodeIdByNodeName(currentParagraph!, 'P');
    const _paragraphNodeId = getNodeIdByNodeName(currentParagraph!);

    expect(paragraphNodeId).toBe('first-paragraph');
    expect(_paragraphNodeId).toBe('first-paragraph');
  });


  it('002_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_First_Child_Span_Node', () => {

    const {
        currentParagraph, spanNode
    } = new GetNodeByTestHelper().arrange_Test_002_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_First_Child_Span_Node();
      
    const paragraphNodeId = getNodeIdByNodeName(spanNode!, 'P');
    const spanNodeId = getNodeIdByNodeName(spanNode!, 'SPAN');
    const _spanNodeId = getNodeIdByNodeName(spanNode!);

    expect(paragraphNodeId).toBe('first-paragraph');
    expect(spanNodeId).toBe('first-span');
    expect(_spanNodeId).toBe('first-span');
    expect(currentParagraph?.firstChild?.nodeName).toBe('SPAN');
  });


  it('003_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_First_Nested_Child_Span_Node', () => {

    const {
        currentParagraph, nestedSpanNode
    } = new GetNodeByTestHelper().arrange_Test_003_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_First_Nested_Child_Span_Node();
      
    const paragraphNodeId = getNodeIdByNodeName(nestedSpanNode!, 'P');
    const firstNestedSpanNodeId = getNodeIdByNodeName(nestedSpanNode!, 'SPAN');
    const _firstNestedSpanNodeId = getNodeIdByNodeName(nestedSpanNode!);

    expect(paragraphNodeId).toBe('first-paragraph');
    expect(firstNestedSpanNodeId).toBe('first-nested-span');
    expect(_firstNestedSpanNodeId).toBe('first-nested-span');
    expect(currentParagraph?.firstChild?.firstChild?.nodeName).toBe('SPAN');
    expect((currentParagraph?.firstChild?.firstChild as unknown as HTMLElement).id).toBe('first-nested-span');
  });


  it('004_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_Last_Nested_Child_Span_Node', () => {

    const {
        currentParagraph, lastNestedSpanNode
    } = new GetNodeByTestHelper().arrange_Test_004_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_Last_Nested_Child_Span_Node();
      
    const paragraphNodeId = getNodeIdByNodeName(lastNestedSpanNode!, 'P');
    const lastNestedSpanNodeId = getNodeIdByNodeName(lastNestedSpanNode!, 'SPAN');
    const _lastNestedSpanNodeId = getNodeIdByNodeName(lastNestedSpanNode!);

    expect(paragraphNodeId).toBe('first-paragraph');
    expect(lastNestedSpanNodeId).toBe('last-nested-span');
    expect(_lastNestedSpanNodeId).toBe('last-nested-span');
    expect(currentParagraph?.firstChild?.firstChild?.firstChild!.nodeName).toBe('SPAN');
    expect((currentParagraph?.firstChild?.firstChild?.firstChild as unknown as HTMLElement).id).toBe('last-nested-span');
  });

});