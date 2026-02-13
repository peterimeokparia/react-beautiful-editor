import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import EditorCursorPositionManager from "../../..";
import CursorManagerTestHelper from './cursorManagerTestHelper';

describe('insertNodeIntoContentEditable', () => {
  let editableDiv: HTMLElement;
  let nodeToInsert: HTMLElement | Node;
  let cursorManagerSpy: any
  let cursorManagerCursorPositionGetSpy: any
  let cursorManagerCursorPositionSetSpy: any
  let cursorPositionManager: EditorCursorPositionManager | undefined;
  
  beforeEach(() => {  
    const paragraphNode = document.createElement('p');
    paragraphNode.id = 'first-paragraph';

    // Create a contenteditable div in the JSDOM environment
    editableDiv = document.createElement('div');
    editableDiv.setAttribute('contenteditable', 'true');
    editableDiv.appendChild(paragraphNode);
    document.body.appendChild(editableDiv);

    // Create the node to be inserted
    nodeToInsert = document.createElement('span');
    (nodeToInsert as unknown as HTMLElement).id = 'cursor';
    nodeToInsert.textContent = '\u200B';
  
    CursorManagerTestHelper.testFixture(paragraphNode, 0, paragraphNode, 0);
    // };
    cursorPositionManager = new EditorCursorPositionManager();
    cursorManagerSpy = jest.spyOn(cursorPositionManager.cursorCaret, 'handleNodeInsertAtCursorPosition');

    const currentParagraph = document.getElementById('first-paragraph');
    cursorManagerCursorPositionGetSpy = jest.spyOn(cursorPositionManager.cursorCaret, 'cursorPosition', 'get').mockReturnValue({ node: currentParagraph, caretOffset: 0 });
    cursorManagerCursorPositionSetSpy = jest.spyOn(cursorPositionManager.cursorCaret, 'cursorPosition', 'set');
  });

  afterEach(() => {
    // Clean up the DOM after each test
    document.body.removeChild(editableDiv);
    cursorPositionManager = undefined;
    cursorManagerCursorPositionGetSpy = undefined;
    cursorManagerCursorPositionSetSpy = undefined;
  });


  it('Test_001_Should_Restore_Cursor_Position', () => {

    const {
     mockCreateRange, currentParagraph
    } = new CursorManagerTestHelper().arrange_Test_001_Should_Restore_Cursor_Position();

    cursorPositionManager!.cursorCaret.cursorPosition = { node: currentParagraph, caretOffset: 0 }
    cursorPositionManager!.cursorCaret.handleNodeInsertAtCursorPosition(nodeToInsert, currentParagraph!);

    expect(mockCreateRange).toHaveBeenCalledTimes(1);
    expect(cursorManagerCursorPositionSetSpy).toHaveBeenCalledTimes(2);
    expect(cursorManagerCursorPositionGetSpy).toHaveBeenCalledTimes(2); // Check!!!!!
    expect(cursorPositionManager!.cursorCaret.cursorPosition.caretOffset).toEqual(0);
    expect(cursorManagerSpy).toHaveBeenCalledTimes(1);
  });


  it('Test_002_arrange_Insert_Node_Into_The_Contenteditable_Div', () => {
   
    const {
     currentParagraph, getMockSelection
    } = new CursorManagerTestHelper().arrange_Test_002_Insert_Node_Into_The_Contenteditable_Div();

    cursorPositionManager!.cursorCaret.handleNodeInsertAtCursorPosition(nodeToInsert, currentParagraph!);

    expect(getMockSelection).toHaveBeenCalledTimes(5);
    expect(cursorManagerSpy).toHaveBeenCalledTimes(1);
  });


  it('Test_003_Should_Store_Cursor_Position', () => {

     const {
     currentParagraph, getMockSelection, getCursorSelectionSpy, getCursorSelectionRangeSpy, storeCursorPositionSpy
    } = new CursorManagerTestHelper().arrange_Test_003_Should_Store_Cursor_Position(cursorPositionManager!);
    
    cursorPositionManager!.cursorCaret.handleNodeInsertAtCursorPosition(nodeToInsert, currentParagraph!);

    expect(getCursorSelectionSpy).toHaveBeenCalled();
    expect(getCursorSelectionSpy).toHaveBeenCalledTimes(1);
    expect(getCursorSelectionRangeSpy).toHaveBeenCalled();
    expect(getCursorSelectionRangeSpy).toHaveBeenCalledTimes(2);
    expect(getMockSelection).toHaveBeenCalled();
    expect(getMockSelection).toHaveBeenCalledTimes(5);
    expect(storeCursorPositionSpy).toHaveBeenCalled();
    expect(storeCursorPositionSpy).toHaveBeenCalledTimes(1);
  });
  

  it('Test_004_Should_Restore_CaretPosition', () => {

    const {
      currentParagraph, cursorManagerCursorPositionSetSpy, cursorManagerCursorPositionGetSpy
    } = new CursorManagerTestHelper().arrange_Test_004_Should_Restore_CaretPosition( cursorPositionManager! );

    cursorPositionManager!.cursorCaret.restoreCaretPosition(currentParagraph, 5);

    expect(cursorManagerCursorPositionSetSpy).toHaveBeenCalled();
    expect(cursorManagerCursorPositionSetSpy).toHaveBeenCalledTimes(1);
    expect(cursorPositionManager?.cursorCaret.cursorPosition?.caretOffset).toBe(5);
    expect(cursorManagerCursorPositionGetSpy).toHaveBeenCalled();
    expect(cursorManagerCursorPositionGetSpy).toHaveBeenCalledTimes(1);
  });


  it('Test_005_Should_Save_CaretPosition_Offset', () => {

     const {
      currentParagraph, spanNode
     } = new CursorManagerTestHelper().arrange_Test_005_Should_Save_CaretPosition_Offset();

    // ACT!
    const caretPosition = { node: spanNode, caretOffset: 0 };
    cursorPositionManager!.cursorCaret.handleNodeInsertAtCursorPosition(caretPosition.node, currentParagraph!);
    caretPosition.caretOffset = cursorPositionManager!.cursorCaret.getCaretPositionOffset(currentParagraph);

    expect(caretPosition.caretOffset).toBe(14);
  });

})