import { it, describe, beforeEach, expect, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import { getNodeFromPath, getPathTo } from '..';
import DomTraversalTestHelper from './domTraversalTestHelper';


describe('Traversing the dom: getNodeFromPath', () => {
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

  it('should return the parent paragraph_001', () => {

    const {
        currentParagraph, textNode
    } = new DomTraversalTestHelper().arrange_Test_001_Parent_Paragraph();
      
    const range = document.createRange();
    const path = getPathTo(range.startContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(path, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(path, currentParagraph!);

    expect(startNodeFromPath).toBe(textNode);
    expect(endNodeFromPath).toBe(textNode);
  });


  it('should return the first child span_002', () => {
      
    const {
      currentParagraph, textNode, spanNode
    } = new DomTraversalTestHelper().arrange_Test_002_arrange_First_Child_SpanNode();
     
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);

    expect(startNodeFromPath).toBe(textNode);
    expect(endNodeFromPath).toBe(spanNode);
  });


  it('should return the nested child span within the first span_003', () => {

    const {
      currentParagraph, spanNode, nestedSpanNode
    } = new DomTraversalTestHelper().arrange_Test_003_Arrange_Nested_Child_Span_Within_The_First_Span();
      
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);

    expect(startNodeFromPath).toBe(spanNode);
    expect(endNodeFromPath).toBe(nestedSpanNode);
  });


  it('should return the nested child span within the first span and the start node is the paragraph_004', () => {
      
    const {
      currentParagraph, textNode, nestedSpanNode
    } = new DomTraversalTestHelper().arrange_Test_004_Arrange_Nested_Child_Span_Within_The_First_Span_Paragraph_Start_Node();
    
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);

    expect(startNodeFromPath).toBe(textNode);
    expect(endNodeFromPath).toBe(nestedSpanNode);
  });
  

  it('should return the second child span within the first paragraph_005', () => {
      
    const {
      currentParagraph, spanNode, siblingSpanNode
    } = new DomTraversalTestHelper().arrange_Test_005_Arrange_Second_Child_Span_Sibling_SpanNode_Within();
      
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);

    expect(startNodeFromPath).toBe(spanNode);
    expect(endNodeFromPath).toBe(siblingSpanNode);
  });


  it('should return the second child span within the first paragraph starting from the parent paragraph node_006', () => {
      
    const {
      currentParagraph, textNode, siblingSpanNode
    } = new DomTraversalTestHelper().arrange_Test_006_Arrange_Second_Child_Span_Sibling_SpanNode_Within_Paragraph_Start_Node();
    
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);

    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);

    expect(startNodeFromPath).toBe(textNode);
    expect(endNodeFromPath).toBe(siblingSpanNode);
  });


  
});