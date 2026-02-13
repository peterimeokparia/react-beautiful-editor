import type { ParagraphBlockProps } from "../../ParagraphBlockComponent/helpers";
import Chart from "../chart";
import FileUpload from "../fileUpload";
import Table from "../table";

export default class Paragraph {
    protected _fileUpload: FileUpload  | undefined;
    protected _chart: Chart | undefined;
    protected _table: Table | undefined;
    protected _paragraphBlockProps: ParagraphBlockProps | undefined;

    constructor( paragraphBlockProps: ParagraphBlockProps ){
        // this._fileUpload = new FileUpload();
        this._chart = new Chart();
        this._table = new Table(); 
        this._paragraphBlockProps = paragraphBlockProps;  
    }
    
    get fileUpload() {
        return this._fileUpload;
    };

    get chart() {
        return this._chart;
    };

    get table() {
        return this._table;
    };
}
