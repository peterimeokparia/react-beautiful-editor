'use client';

// @ts-ignore - package provides types that can't be resolved via its "exports" field; treat as any
import { StandaloneStructServiceProvider } from 'ketcher-standalone';
import { Ketcher } from "ketcher-core";
import { Editor } from 'ketcher-react';
import Miew from "miew";
import "ketcher-react/dist/index.css";
import "miew/dist/miew.min.css";

// Need to work on this...

(window as any).Miew = Miew;

export default class ChemNodeEditorManager {
  private _smilesStructure: string = "";
  private _molFileStructure: string = "";
  private _structServiceProvider: any = new StandaloneStructServiceProvider();

  constructor() {}

  get smilesStructure() {
    return this._smilesStructure;
  }

  set smilesStructure(smilesStructure: string) {
    this._smilesStructure = smilesStructure;
  }

  get molFileStructure() {
    return this._molFileStructure;
  }

  private set molFileStructure(molFileStructure: string) {
    this._molFileStructure = molFileStructure;
  }

  private async handleEditorLoad(ketcherInstance: Ketcher) {
    try {
        // Access the structure data using getSmiles or getMolfile
        (window as any).ketcher = ketcherInstance;

        const smiles = await ketcherInstance.getSmiles();
        if ( smiles ) {
          this.smilesStructure = smiles;
        }
        
        const molfile = await ketcherInstance.getMolfile();
        if ( molfile ) {
         this.molFileStructure = molfile;
        }
        

    } catch (error: any) {
      console.log('handleEditorLoad', error)
    }
  }

  public editor() {
    return (
      <>
        <Editor
          onInit={this.handleEditorLoad}
          staticResourcesUrl={""}
          structServiceProvider={this._structServiceProvider}
          errorHandler={(err) => console.log(err)}
        />
          
        {/* molStructure,  */}
        <div>
          <p>Structure in SMILES format:</p>
          <pre>{this.smilesStructure}</pre>
        </div>
      
        <div>
          <p>Structure in MOL format:</p>
          <pre>{this.molFileStructure}</pre>
        </div>
      </>

    );
  }

}
