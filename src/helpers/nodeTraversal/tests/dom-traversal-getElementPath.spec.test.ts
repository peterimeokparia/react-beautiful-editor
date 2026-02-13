import { it, describe, beforeEach, expect, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import { getElementPath, getNodeFromPath, getPathTo } from '..';
import DomTraversalTestHelper from './domTraversalTestHelper';


describe('Traversing the dom. Get path from node: getElementPath', () => {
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


  it('should return the path to the parent paragraph_001', () => {

    const {
      currentParagraph
    } = new DomTraversalTestHelper().arrange_Test_001_Parent_Paragraph();

    const range = document.createRange();
    const path = getPathTo(range.startContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(path, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(path, currentParagraph!);
    const startPathFromStartNode = getElementPath(startNodeFromPath!, 'test-div');
    const endPathFromEndNode = getElementPath(endNodeFromPath!, 'test-div'); 

    expect(path[0]).toBe(startPathFromStartNode[0]);
    expect(path[0]).toBe(endPathFromEndNode[0]);
  });


  it('should return the path to the first child span_002', () => {

    const {
      currentParagraph
    } = new DomTraversalTestHelper().arrange_Test_002_arrange_First_Child_SpanNode();

    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);
    const startPathFromStartNode = getElementPath(startNodeFromPath!, 'test-div');
    const endPathFromEndNode = getElementPath(endNodeFromPath!, 'test-div'); 

    expect(startPath[startPath?.length - 1]).toBe(startPathFromStartNode[0]);
    expect(endPath[endPath?.length - 1]).toBe(endPathFromEndNode[0]);
  });


  it('should return the path to the nested child span within the first span_003', () => {

    const {
      currentParagraph
    } = new DomTraversalTestHelper().arrange_Test_003_Arrange_Nested_Child_Span_Within_The_First_Span();

    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);
    const startPathFromStartNode = getElementPath(startNodeFromPath!, 'test-div');
    const endPathFromEndNode = getElementPath(endNodeFromPath!, 'test-div'); 

    expect(startPath[startPath?.length - 1]).toBe(startPathFromStartNode[0]);
    expect(endPath[endPath?.length - 1]).toBe(endPathFromEndNode[0]);
  });


  it('should return the path to the nested child span within the first span and the start node is the paragraph_004', () => {
    
    const {
      currentParagraph
    } = new DomTraversalTestHelper().arrange_Test_004_Arrange_Nested_Child_Span_Within_The_First_Span_Paragraph_Start_Node();

    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);
    const startPathFromStartNode = getElementPath(startNodeFromPath!, 'test-div');
    const endPathFromEndNode = getElementPath(endNodeFromPath!, 'test-div'); 

    expect(startPath[startPath?.length - 1]).toBe(startPathFromStartNode[startPathFromStartNode?.length-1]);
    expect(endPath[endPath?.length - 1]).toBe(endPathFromEndNode[endPathFromEndNode?.length-1]);
  });
  

  it('should return the path to the second child span within the first paragraph_005', () => {

    const {
      currentParagraph
    } = new DomTraversalTestHelper().arrange_Test_005_Arrange_Second_Child_Span_Sibling_SpanNode_Within();

    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);
    const startPathFromStartNode = getElementPath(startNodeFromPath!, 'test-div');
    const endPathFromEndNode = getElementPath(endNodeFromPath!, 'test-div'); 

    expect(startPath[startPath?.length - 1]).toBe(startPathFromStartNode[startPathFromStartNode?.length-1]);
    expect(endPath[endPath?.length - 1]).toBe(endPathFromEndNode[endPathFromEndNode?.length-1]);
  });


  it('should return the path to the second child span within the first paragraph starting from the parent paragraph node._006', () => {
    
    const {
      currentParagraph
    } = new DomTraversalTestHelper().arrange_Test_006_Arrange_Second_Child_Span_Sibling_SpanNode_Within_Paragraph_Start_Node();

    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    const startNodeFromPath = getNodeFromPath(startPath, currentParagraph!);
    const endNodeFromPath = getNodeFromPath(endPath, currentParagraph!);
    const startPathFromStartNode = getElementPath(startNodeFromPath!, 'test-div');
    const endPathFromEndNode = getElementPath(endNodeFromPath!, 'test-div'); 

    expect(startPath[startPath?.length - 1]).toBe(startPathFromStartNode[startPathFromStartNode?.length-1]);
    expect(endPath[endPath?.length - 1]).toBe(endPathFromEndNode[endPathFromEndNode?.length-1]);
  });


});