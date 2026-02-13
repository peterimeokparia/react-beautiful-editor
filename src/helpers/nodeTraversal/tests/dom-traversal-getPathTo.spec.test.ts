import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import { getPathTo } from '..';
import DomTraversalTestHelper from './domTraversalTestHelper';

describe('Traversing the dom: getPathTo', () => {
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

  it('001_should return the path to the parent paragraph', () => {

    const {
        currentParagraph, mockRange,
    } = new DomTraversalTestHelper().arrange_Test_001_Parent_Paragraph();
      
    const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
    const range = document.createRange();
    const path = getPathTo(range.startContainer, currentParagraph!);

    expect(mockCreateRange).toHaveBeenCalled();
    expect(path[0]).toBe(0);
  });


  it('002_should return the path to the first child span', () => {

     const {
        currentParagraph, mockRange
    } = new DomTraversalTestHelper().arrange_Test_002_arrange_First_Child_SpanNode(`this is the first span`);
  
    const mockGetSelection = jest.spyOn(document, 'getSelection');
    const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
    const selection = document.getSelection();
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);
    
    expect(mockGetSelection).toHaveBeenCalled();
    expect(mockCreateRange).toHaveBeenCalled();
    expect(startPath[startPath?.length-1]).toBe(0);
    expect(endPath[endPath?.length-1]).toBe(1);
    expect(selection?.toString()).toBe(`this is the first span`);
    expect(currentParagraph?.childNodes?.length).toBe(2);
  });

  it('003_should return the path to the nested child span within the first span', () => {

      const {
          currentParagraph, mockRange // mockRange not needed!!!
      } = new DomTraversalTestHelper().arrange_Test_003_Arrange_Nested_Child_Span_Within_The_First_Span(`this is the first nested span within the original span`);
    
    const mockGetSelection = jest.spyOn(document, 'getSelection');
    const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
    const selection = document.getSelection();
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);

    expect(mockGetSelection).toHaveBeenCalled();
    expect(mockCreateRange).toHaveBeenCalled();
    expect(startPath[0]).toBe(1);
    expect(endPath[endPath?.length-1]).toBe(1);
    expect(currentParagraph?.childNodes?.length).toBe(2);
    expect(selection?.toString()).toBe(`this is the first nested span within the original span`);
  });


  it('004_should return the path to the nested child span within the first span and the start node is the paragraph', () => {
    
    const text = `first paragraph textthis is the first spanthis is the first nested span within the original span`;

    const {
        currentParagraph, mockRange
    } = new DomTraversalTestHelper().arrange_Test_004_Arrange_Nested_Child_Span_Within_The_First_Span_Paragraph_Start_Node( text );
          
    const mockGetSelection = jest.spyOn(document, 'getSelection');
    const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
    const selection = document.getSelection();
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);

    expect(mockGetSelection).toHaveBeenCalled();
    expect(mockCreateRange).toHaveBeenCalled();    
    expect(startPath[0]).toBe(0);
    expect(endPath[endPath?.length-1]).toBe(1);
    expect(currentParagraph?.childNodes?.length).toBe(2);
    expect(selection?.toString()).toBe(text);
  });

  it('005_should return the path to the second child span within the first paragraph start node is the first span', () => {
      
      const text = `this is the first spanthis is the second span within the parent paragraph`;

      const {
          currentParagraph, mockRange, spanNode, siblingSpanNode
      } = new DomTraversalTestHelper().arrange_Test_005_Arrange_Second_Child_Span_Sibling_SpanNode_Within( text );
          
    const mockGetSelection = jest.spyOn(document, 'getSelection');
    const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
    const selection = document.getSelection();
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);

    expect(mockGetSelection).toHaveBeenCalled();
    expect(mockCreateRange).toHaveBeenCalled();
    expect(startPath[0]).toBe(1);
    expect(endPath[endPath?.length-1]).toBe(2);
    expect(currentParagraph?.childNodes?.length).toBe(3);
    expect(selection?.toString()).toBe(`${spanNode.textContent}${siblingSpanNode.textContent}`);
  });


  it('006_should return the path to the second child span within the first paragraph starting from the parent paragraph node.', () => {
      
    const text = `first paragraph textthis is the first spanthis is the second span within the parent paragraph`;

    const {
        currentParagraph, mockRange
    } = new DomTraversalTestHelper().arrange_Test_006_Arrange_Second_Child_Span_Sibling_SpanNode_Within_Paragraph_Start_Node(text);
    
    const mockGetSelection = jest.spyOn(document, 'getSelection');
    const mockCreateRange = jest.spyOn(document, 'createRange').mockReturnValue(mockRange);
    const selection = document.getSelection();
    const range = document.createRange();
    const startPath = getPathTo(range.startContainer, currentParagraph!);
    const endPath = getPathTo(range.endContainer, currentParagraph!);

    expect(mockGetSelection).toHaveBeenCalled();
    expect(mockCreateRange).toHaveBeenCalled();    
    expect(startPath[0]).toBe(0);
    expect(endPath[endPath?.length-1]).toBe(2);
    expect(currentParagraph?.childNodes?.length).toBe(3);
    expect(selection?.toString()).toBe(text);
  });


});