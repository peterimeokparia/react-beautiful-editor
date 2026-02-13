
import { it, describe, expect, jest, afterEach } from '@jest/globals';
import { fireEvent } from '@testing-library/dom'; 
import { SelectionEventTestHelper } from './editorParagraphNodeSelectionEventListenerTestHelper/editorParagraphNodeSelectionEventListenerTestHelper';
import EditorSelectionNodeDecoratorEventListener from '..';
import '@testing-library/jest-dom';


describe('Paragraph Node Selection Events. Handle Node Decoration', () => {
    let paragraphSelectionEventListener: EditorSelectionNodeDecoratorEventListener;

    afterEach(() => {
        
        jest.restoreAllMocks(); // Restore all mocks after each test

    });


    it('test_001_handleSelectionEvent: Handle single paragraph node selection.', async () => { 

        const {

            paragraphNodeManager, 
            cursorManager,
            nodeManager,
            selection,
            mockHandleSingleParagraphNodeSelection,
            mockNodeManagerhandleClassListOnDecoratedNodes,
            firstParagraph,
            handleSettingSelectionData

        } = new SelectionEventTestHelper()
            .arrange_Test_Single_Paragraph_Selection();

        paragraphSelectionEventListener = new EditorSelectionNodeDecoratorEventListener(
            'testAuthorId',
            nodeManager,
            paragraphNodeManager,
            cursorManager,
            handleSettingSelectionData
        );

            paragraphSelectionEventListener.handleSelection();

            firstParagraph!.focus();

            const selectStartEvent = new Event('selectstart', {
                bubbles: true,
                composed: true
            });

            firstParagraph!.dispatchEvent(selectStartEvent);

            fireEvent.mouseUp(firstParagraph!, { bubbles: true });
        
        expect(selection?.toString()).toBe('first');
        expect(mockHandleSingleParagraphNodeSelection).toHaveBeenCalled();
        expect(mockHandleSingleParagraphNodeSelection).toHaveBeenCalledTimes(1);
        expect(mockNodeManagerhandleClassListOnDecoratedNodes).toHaveBeenCalled();
        
    });


    it('test_002_handleSelectionEvent: Handle multipe paragraph node selection.', async () => { 

          document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p id='first-paragraph' data-testid="first-paragraph-testId">first</p>
                <p id='second-paragraph' data-testid="second-paragraph-testId">second</p>
                <p id='third-paragraph' data-testid="third-paragraph-testId">third</p>
                <p id='fourth-paragraph' data-testid="fouth-paragraph-testId">fourth</p>
            </div>
        `;

        const {

            editor,
            paragraphNodeManager, 
            cursorManager,
            nodeManager, 
            mockHandleMultiParagraphNodeSelection,
            mockNodeManagerhandleClassListOnDecoratedNodes,
            firstParagraph,
            secondParagraph, 
            thirdParagraph, 
            selection,
            handleSettingSelectionData

        } = new SelectionEventTestHelper()
            .arrange_Test_MuildParagraphCollection_Multi_Paragraph_Selection();

        paragraphSelectionEventListener = new EditorSelectionNodeDecoratorEventListener(
            'testAuthorId',
            nodeManager,
            paragraphNodeManager,
            cursorManager, 
            handleSettingSelectionData
        );

        paragraphSelectionEventListener.handleSelection();

        const paragraphCollection = [ firstParagraph, secondParagraph, thirdParagraph ];

        paragraphCollection.forEach( ( paragraphNode, index ) => {

            paragraphNode!.focus();

            const selectStartEvent = new Event('selectstart', {
                bubbles: true,
                composed: true
            });

            paragraphNode!.dispatchEvent(selectStartEvent);

            fireEvent.mouseUp(editor!, { bubbles: true });

            const selectionTextVerification = [ 'first', 'second', 'third' ];

            expect(selection?.toString().includes(selectionTextVerification[ index ])).toBe( true );
            expect(mockHandleMultiParagraphNodeSelection).toHaveBeenCalled();
            expect(mockNodeManagerhandleClassListOnDecoratedNodes).toHaveBeenCalled();
        });

       
    });


 });
