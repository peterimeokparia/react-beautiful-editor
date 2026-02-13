import  * as katex from 'katex';
import EditorCursorPositionManager from '../editorCursorPositionManager';
// import "katex/dist/katex.min.css";
// import './katex.css';
// import './App.css'


interface EditChemSpan extends Array<string> {};

export interface IRangeSelectionUtility {
    selection: Selection | null;
    range: Range | null;
    selectedText: string | null;
    rangeStartContainer: Node | null;
    rangeEndContainer: Node | null;
    rangeStartOffSet: number;
    rangeEndOffSet: number;
}

export default class EditorMolecularFormulaNodeManager {
  private _editChemSpanNode: boolean = false;
  private _editChemSpan: EditChemSpan = [];
  
  constructor() {}

  get editChemSpanNode() {
    return this._editChemSpanNode;
  }

  set editChemSpanNode(chemSpanNodeValue: boolean) {
    this._editChemSpanNode = chemSpanNodeValue;
  }

  // handleChemNode(_e: React.MouseEvent<HTMLButtonElement, MouseEvent>, editorRangeSelectionManager: EditorRangeSelectionManager) {
  handleChemNode( editorCursorPositionManager:  EditorCursorPositionManager ) {
    try {
      if ( !editorCursorPositionManager ) throw Error('handleChemNode: editorCursorPositionManager is undefined');
      
        const selection = editorCursorPositionManager.cursorSelection.getCursorSelection();
        if ( !selection ) throw Error('selection is not defined!');

        const selectionText = selection.toString();

        const range = editorCursorPositionManager.cursorSelection.getCursorSelectionRange();

        if ( selectionText && range ) {
          // setTimeout(() => {
             range?.extractContents();
          // }, 3000);

        //  / setTimeout(() => {
          let newSpan = this.spanElementCreator( selectionText );
          newSpan.style.display = 'inline-block';
          newSpan.style.border = '4px solid #f76707';
          newSpan.style.borderRadius = '1px';
          newSpan.style.paddingTop = '5px';
          newSpan.style.paddingBottom = '5px';
          newSpan.style.marginTop = '5px';
          newSpan.style.marginBottom = '5px';

          katex.render( selectionText, newSpan, {
            // displayMode: !this.__inline, // true === block display //
            displayMode: false, // true === block display /
            errorColor: '#cc0000',
            output: 'html',
            strict: 'warn',
            throwOnError: false,
            trust: false,
          });

          newSpan.contentEditable = 'false';
          range?.insertNode(newSpan);
          this.moveCursorToEndOfFile();
        // }, 3000);
      }
    } catch (error: any) {
      console.log('handleChemNode Error', error);
    }
  }

  private spanElementCreator(rawInput: string): HTMLInputElement | HTMLSpanElement {
    const spanElement = document.createElement('span');
    spanElement.id = `katex-span-node-${crypto.randomUUID()}`
    spanElement.className = '_katex';
    spanElement.style.backgroundColor = 'yellow';
    spanElement.dataset.myAttribute = rawInput; // Example of setting a data attribute
    spanElement.ondblclick = () => this.editChemNode(spanElement);
    
    if (this.editChemSpanNode) {
      const chemInput = document.createElement('input');
      chemInput.type = 'text';
      chemInput.value = this._editChemSpan[0];
      chemInput.onchange = (e) => {
        const newValue = (e.target as HTMLInputElement).value;
        spanElement.dataset.myAttribute = newValue;
        spanElement.innerHTML = '';
        spanElement.style.display = 'inline-block';
        spanElement.style.paddingTop = '5px';
        spanElement.style.paddingBottom = '5px';
        spanElement.style.marginTop = '5px';
        spanElement.style.marginBottom = '5px';

        katex.render(newValue, spanElement, {
          // displayMode: !this.__inline, // true === block display //
          displayMode: false, // true === block display /
          errorColor: '#cc0000',
          output: 'html',
          strict: 'warn',
          throwOnError: false,
          trust: false
        });
      };
      return chemInput;
    }        
    return spanElement;
  }

  private editChemNode(spanElement: HTMLSpanElement) {
    const dataValue = spanElement.dataset.myAttribute;
    this._editChemSpan.splice(0, 1, dataValue!);
    this.editChemSpanNode = true;

    const handleOnChange = (e: Event, spanElement: HTMLSpanElement, inputElement: HTMLInputElement) => {
      const value = (e.target as HTMLInputElement).value;
      console.log('handleTextChangeValue', value)
      console.log('spanElement', spanElement)
      console.log('inputElement', inputElement)
    };

    const inputElement = document.createElement('input');
    inputElement.style.maxWidth = '10';
    inputElement.style.maxHeight = '10';
    inputElement.type = 'text';
    inputElement.value = dataValue!;
    inputElement.onchange = e => handleOnChange(e, spanElement, inputElement)
    inputElement.onblur = () => this.handleOnBlur(inputElement);
    spanElement!.parentNode!.replaceChild(inputElement, spanElement);
    inputElement.focus();
  }

  private handleOnBlur(inputElement: HTMLInputElement){           
    const newSpanElement = document.createElement('span');
    newSpanElement.className = '_katex';
    newSpanElement.style.backgroundColor = 'yellow';
    newSpanElement.dataset.myAttribute = inputElement?.value;
    newSpanElement.innerText = inputElement?.value;
    newSpanElement.ondblclick = () => this.editChemNode(newSpanElement);
    newSpanElement.style.display = 'inline-block';
    newSpanElement.style.paddingTop = '5px';
    newSpanElement.style.paddingBottom = '5px';
    newSpanElement.style.marginTop = '5px';
    newSpanElement.style.marginBottom = '5px';

    katex.render(inputElement?.value, newSpanElement, {
      // displayMode: !this.__inline, // true === block display //
      displayMode: true, // true === block display /
      errorColor: '#cc0000',
      output: 'html',
      strict: 'warn',
      throwOnError: false,
      trust: false,
    });

    newSpanElement.insertAdjacentText('afterend', '\u00A0');
    newSpanElement.insertAdjacentText('afterend', 'test');
    newSpanElement.contentEditable = 'false';
    inputElement!.parentNode!.replaceChild(newSpanElement, inputElement);
    this.editChemSpanNode = false;
    newSpanElement.focus();
  }

  private moveCursorToEndOfFile() {
    const range = document.createRange();
    const selection = window.getSelection();

    if ( !selection ) return;

    const focusNode = selection!.focusNode;
    range.setStart(focusNode!.parentNode!, focusNode!.parentNode!.childNodes?.length);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
    range.collapse(false);
  }

}
