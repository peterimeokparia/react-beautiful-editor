
import type { INewNodeElement, NonReadonlyKeys } from "../../types";

export default class EditorNodeCreatorManager {
  
  constructor() {}

  get editorDom() {
    return document;
  } 

  createCustomTextNode<T extends { [ key:string]:  any }>(newNodeElement: INewNodeElement, e: Event, selectedElement?: T, cb?:(node: HTMLElement) => { node: HTMLElement, updateNode: boolean } | undefined  ) {
    try {
        if ( !newNodeElement ) throw new Error(`No property object defined.`);
        if ( !e ) throw new Error(`Event not defined.`);

        let textNode = this.editorDom.createElement(newNodeElement?.elementName) as HTMLElement;
        textNode.onclick = () => {     
          if ( cb ) {
            let result  = cb( textNode );
            if ( result && result.updateNode ) {
              textNode = result?.node;
            }
          }
        }
        return this.createNode( textNode, newNodeElement, selectedElement );
      } catch (error) {
        throw error;
    }
  }

  createImageNode(newNodeElement: INewNodeElement, imageSrc: string, cb?:(imageNode: HTMLImageElement) => { node: HTMLImageElement, updateNode: boolean } | undefined  ) {
    try {
        if ( !newNodeElement ) throw new Error(`No property object defined.`);
        if ( !imageSrc ) throw new Error(`Image Source string is not set.`);
       
        let imgContainer = this.editorDom.createElement('div');
        imgContainer.contentEditable='true';
        imgContainer.style.margin = '5px';
        
        let imageNode = this.editorDom.createElement(newNodeElement?.elementName) as HTMLImageElement;
        imageNode.src = imageSrc; 
        imageNode.width = 100;
        imageNode.height = 100;
        // imageNode.style.height = '10vh';
        // imageNode.style.width = '10vw';
        // imageNode.style.display = 'block'; // Ensure the image is displayed in a block to put it on a new line
        // imageNode.style.float = 'left';
        // imageNode.style.marginRight = 'auto';
        // imageNode.style.marginLeft = 'auto';
        imageNode.onclick = () => {     
          if ( cb ) {
            let result  = cb( imageNode );
            if ( result && result.updateNode ) {
              imageNode = result?.node;
            }
          }
        }

        return this.createNode(imageNode, newNodeElement) as HTMLImageElement
      } catch (error) {
        throw error;
    }
  }

  createParagraphNode(newNodeElement: INewNodeElement) {
    try {
        if ( !newNodeElement ) throw new Error(`No property object defined.`);

        let paragraphNode = this.editorDom.createElement(newNodeElement?.elementName) as HTMLParagraphElement;
        paragraphNode.contentEditable = 'true';
        return this.createNode(paragraphNode, newNodeElement ) as HTMLParagraphElement;     
      } catch (error) {
        throw error;
    }
  }

  createSpanNode(newNodeElement: INewNodeElement) {
    try {
        if ( !newNodeElement ) throw new Error(`No property object defined.`);

        let span = this.editorDom.createElement(newNodeElement?.elementName) as HTMLSpanElement;
        return this.createNode(span, newNodeElement ) as HTMLSpanElement;     
      } catch (error) {
        throw error;
    }
  }

  createEditorTextNode(newNodeElement: INewNodeElement) {
    try {
        if ( !newNodeElement ) throw new Error(`No property object defined.`);

        //return this.editorDom.createTextNode("");

        return this.editorDom.createTextNode(`\u200B`);     
        // return this.editorDom.createTextNode((newNodeElement?.attributes[0]?.content === null) ? `\u200B` : `` );   
      } catch (error) {
        throw error;
    }
  }

  createNode<T extends { [ key:string]:  any }>(htmlNode: HTMLElement, newNodeElement: INewNodeElement, selectedElement?: T) {
    try {
        if ( !newNodeElement ) throw new Error(`No property object defined.`);
        if ( newNodeElement?.attributes?.length === 0 ) return htmlNode;

        newNodeElement?.attributes?.forEach(attribute => {
          let mutableKey = attribute.key as unknown as keyof NonReadonlyKeys<typeof htmlNode>;
          if ( attribute.key === 'classList' && htmlNode ) {
            htmlNode['classList'].add(attribute?.value);
            return;
          }

          if ( attribute.key === 'dataset' && htmlNode  ) {
            if (selectedElement) {
              htmlNode[  'textContent' ] = selectedElement[ attribute.key ][attribute.value];
              return;
            }
            htmlNode['dataset'][attribute.value] = attribute?.value;
            return;
          }

          if ( selectedElement && attribute.key && !attribute?.value  && htmlNode ) {
            htmlNode[ mutableKey ] = selectedElement[ attribute.key ];
            return;
          } 

          if ( attribute && attribute?.value) {
            htmlNode[ mutableKey ] = attribute.value;
          }
        });
        return htmlNode;
      } catch (error) {
        throw error;
    }
  }
  
}