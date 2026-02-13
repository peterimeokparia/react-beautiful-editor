import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { fireEvent, getByTestId } from '@testing-library/dom';
import EditorCursorPositionManager from "../../..";
import EditorStateManager from "../../../../editorStateManager";
import EditorCursorManagerEventListener from '..';
import '@testing-library/jest-dom';

describe('Checks cursorManager event listeners', () => {
  let editableDiv: HTMLElement;
  let cursorManagerEventListener: EditorCursorManagerEventListener;
  let cursorManager: EditorCursorPositionManager;
  let stateManager: EditorStateManager | undefined;
  let mockHandleCursorPositionListener: any;
  let mockCursorManagerSaveCaretPositionOffset: any;
  let mockCursorEditorListenerEditorState: any; 
  let mockCursorManagerHandleEditorState: any;
 
  // Set up the DOM and mock function before each test
  beforeEach(() => {
    jest.useFakeTimers(); // Enable fake timers

    // Set up a simple DOM structure
    document.body.innerHTML = `
      <div data-testid="editable-div" id="test-div" contenteditable="true"></div>
    `;

    editableDiv = getByTestId(document.body, 'editable-div');

    stateManager = new EditorStateManager();
    cursorManager = new EditorCursorPositionManager();
    cursorManagerEventListener = new EditorCursorManagerEventListener( editableDiv, cursorManager,  stateManager );

    mockHandleCursorPositionListener =  jest.spyOn(cursorManagerEventListener, 'handleCursorPosition');
    mockCursorManagerSaveCaretPositionOffset =  jest.spyOn(cursorManager.cursorCaret, 'getCaretPositionOffset').mockReturnValue(10);
    
    mockCursorEditorListenerEditorState =  jest.spyOn(cursorManagerEventListener, 'handleEditorState');
    mockCursorManagerHandleEditorState =  jest.spyOn(stateManager, 'handleEditorState');
    
    jest.spyOn(global, 'setTimeout');  
    jest.useFakeTimers();
    jest.runAllTimers();

  });
  
  afterEach(() => {
    jest.restoreAllMocks(); // Restore all mocks after each test
    jest.runOnlyPendingTimers(); // Clear any pending timers
  });

  it.each(['focusin', 'input', 'click', 'load', 'change'] as const ) ('should fire Editor events for cursor positioning %s', (eventName: 'focusin' | 'input' | 'click' | 'load' | 'change') => {
   
    cursorManagerEventListener.handleCursorPosition();

    const result = cursorManager.cursorCaret.getCaretPositionOffset( editableDiv );

    if ( eventName === 'focusin' ) {

      editableDiv.focus();

    } else {

      (fireEvent as any)[eventName](editableDiv);

    }

    expect(mockHandleCursorPositionListener).toHaveBeenCalled();
    expect(mockHandleCursorPositionListener).toHaveBeenCalledTimes(1);
    expect(mockCursorManagerSaveCaretPositionOffset).toHaveBeenCalled();
    expect(mockCursorManagerSaveCaretPositionOffset).toHaveBeenCalledTimes(1); // check !!!!
    expect(result).toBe(10);

  });


  it.each(['focusin', 'input', 'click', 'load', 'change'] as const ) ('should fire Editor events for cursor editor state management %s', (eventName: 'focusin' | 'input' | 'click' | 'load' | 'change') => {
   
    cursorManagerEventListener.handleEditorState();

    stateManager?.handleEditorState( editableDiv );

    if ( eventName === 'focusin' ) {

      editableDiv.focus();

    } else {

      (fireEvent as any)[eventName](editableDiv);

    }

    expect(mockCursorEditorListenerEditorState).toHaveBeenCalled();
    expect(mockCursorEditorListenerEditorState).toHaveBeenCalledTimes(1);
    expect(mockCursorManagerHandleEditorState).toHaveBeenCalled();
    expect(mockCursorManagerHandleEditorState).toHaveBeenCalledTimes(2);
  });

});