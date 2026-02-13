
export default class EditorRangeSelectionManager {
  private _selection: Selection | null = null;
  private _range: Range | null = null;
  private _selectedText: string | null = null;
  private _rangeStartContainer: Node | null = null;
  private _rangeEndContainer: Node | null = null;
  private _rangeStartOffSet: number = 0;
  private _rangeEndOffSet: number = 0;
  
  constructor() {}

  get selection() {
    return this._selection;
  }

  private set selection(selection: Selection | null) {
    this._selection = selection;
  }

  get range() {
    return this._range;
  }

  private set range(range: Range | null) {
    this._range = range;
  }

  get selectedText() {
    return this._selectedText;
  }

  private set selectedText(selectedText: string | null) {
    this._selectedText = selectedText;
  }

  get rangeStartContainer() {
    return this._rangeStartContainer;
  }

  private set rangeStartContainer(rangeStartContainer: Node | null) {
    this._rangeStartContainer = rangeStartContainer;
  }

  get rangeEndContainer() {
    return this._rangeEndContainer;
  }

  private set rangeEndContainer(rangeEndContainer: Node | null) {
    this._rangeEndContainer = rangeEndContainer;
  }

  get rangeStartOffSet() {
    return this._rangeStartOffSet;
  }

  private set rangeStartOffSet(rangeStartOffSet: number) {
    this._rangeStartOffSet = rangeStartOffSet;
  }

  get rangeEndOffSet() {
    return this._rangeEndOffSet;
  }

  private set rangeEndOffSet(rangeEndOffSet: number) {
    this._rangeEndOffSet = rangeEndOffSet;
  }

  handleRangeSelection() {
    try {
        this.selection = window.getSelection();
        if (this.selection && this.selection?.rangeCount > 0) {
          this.range = this.selection.getRangeAt(0);
          this.selectedText = this.selection?.toString();
          if (this.selectedText !== "") {
            this.rangeStartContainer = this.range?.startContainer;
            this.rangeEndContainer = this.range?.endContainer;
            this.rangeStartOffSet = this.range?.startOffset;
            this.rangeEndOffSet = this.range?.endOffset;
          }
        }
    } catch (error: any) {
      console.log('handleRangeSelectionError', error)
    }
  }

}
