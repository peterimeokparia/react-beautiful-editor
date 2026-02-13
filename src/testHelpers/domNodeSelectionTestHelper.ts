import { jest } from '@jest/globals';
import type EditorWebSocketManager from '../operations/editorWebSocketManager';


export default class DomNodeSelectionTestHelper {

    constructor(){}

    static testFixture(startContainer: HTMLElement, startOffset: number, endContainer: HTMLElement, endOffset: number, selectionText?: string, nodeToInsert?: Node | HTMLElement ) {
      
       const mockRange = {
          getBoundingClientRect: jest.fn(() => ({
            bottom: 0,
            height: 0,
            left: 0,
            right: 0,
            top: 0,
            width: 0
          })),
          getClientRects: jest.fn(() => []),
          setStart: jest.fn(),
          setEnd: jest.fn(),
          startOffset,
          endOffset,
          startContainer,
          endContainer,
          selectNodeContents: jest.fn(),
          collapse: jest.fn().mockReturnValue(false), 
          insertNode: nodeToInsert && jest.fn().mockReturnValue(nodeToInsert),
        };
    
        Object.defineProperty(document, 'createRange', {
            value: jest.fn(() => mockRange),
            writable: true
        });

        const mockSelection = {
          addRange: jest.fn(),
          removeAllRanges: jest.fn(),
          // Add any other methods/properties your code uses
          // Example: if you need to check if a range exists
          rangeCount: 1,
          getRangeAt: jest.fn().mockReturnValue(mockRange),
          toString: selectionText && jest.fn().mockReturnValue(selectionText)
        };
        
        Object.defineProperty(window, 'getSelection', {
            value: jest.fn(() => mockSelection),
            writable: true,
        });
    
        Object.defineProperty(document, 'getSelection', {
            value: jest.fn(() => mockSelection),
            writable: true,
        });

        return { mockRange, mockSelection };
    }

    public handleMockRange(startContainer: Node|HTMLElement, startOffset: number, endContainer: Node|HTMLElement, endOffset: number, nodeToInsert?: Node | HTMLElement): any {
        const mockRange = {
          getBoundingClientRect: jest.fn(() => ({
            bottom: 0,
            height: 0,
            left: 0,
            right: 0,
            top: 0,
            width: 0,
          })),
          getClientRects: jest.fn(() => []),
          setStart: jest.fn(),
          setEnd: jest.fn(),
          startOffset,
          endOffset,
          startContainer,
          endContainer,
          selectNodeContents: jest.fn(),
          collapse: jest.fn().mockReturnValue(false),
          insertNode: jest.fn().mockReturnValue(nodeToInsert),
        };
        
        Object.defineProperty(document, 'createRange', {
          value: jest.fn(() => mockRange),
          writable: true
        });

        return mockRange;
    }

    public handleMockSelection(mockRange: any, selectionText?: string, anchorNode?: HTMLElement | Node, focusNode?: HTMLElement | Node ): any {
        const mockSelection = {
          addRange: jest.fn(),
          removeAllRanges: jest.fn(),
          rangeCount: 100000,
          getRangeAt: jest.fn().mockReturnValue(mockRange),
          toString: selectionText && jest.fn().mockReturnValue(selectionText),
          anchorNode,
          focusNode, 
        };
        
        Object.defineProperty(window, 'getSelection', {
          value: jest.fn(() => mockSelection),
          writable: true,
        });
        
        Object.defineProperty(document, 'getSelection', {
          value: jest.fn(() => mockSelection),
          writable: true,
        });

        return mockSelection;
    }

    public handleSessionStorageMock() {
       let store: { [ key: string ]: string } = {};
       const sessionStorageMock = (function () {
        // let store: { [ key: string ]: string } = {};
        return {
          getItem( key: string ) {
            return store[key] || null;
          },
          setItem( key: string, value: string ) {
            store[key] = value;
          },
          removeItem( key: string ) {
            delete store[key];
          },
          clear() {
            store = {};
          },
        };
      })();

      Object.defineProperty(window, 'sessionStorage', {
        value: sessionStorageMock,
        writable: true, // Allow reassigning values to this property if needed
      });

      return store
  }

  public handleMapStoreMock() {
       let store: { [ key: string ]: any } = {};
       const mockMapStore = (function () {
        // let store: { [ key: string ]: string } = {};
        return {
          get( key: string ) {
            return store[key] || null;
          },
          set( key: string, value: string ) {
            store[key] = value;
          },
          delete( key: string ) {
            delete store[key];
          },
          clear() {
            store = {};
          },
        };
      })();
      
      Object.defineProperty(global, 'Map', {
        value: mockMapStore,
        writable: true, // Allow reassigning values to this property if needed
      });

      return mockMapStore
  }

  
  public handleWebsocketMock() {
    const mockSend = jest.fn();
    // const  mockonopen: ((event: Event) => void) | null = null;
    const  mockonopen: ((event: Event) => void) | null = null;
   
    // const mockClose = jest.fn((code?: number, reason?: string) => {
    // // Manually call the onclose handler when close() is called
    //   if (mockWebSocket.eventHandlers.close) {
    //     mockWebSocket.eventHandlers.close({ code, reason, wasClean: true } as CloseEvent);
    //   }
    // })

    const MockWebSocket: any = jest.fn().mockImplementation(() => ({
      send: mockSend,
      readyState: WebSocket.OPEN,
      close: jest.fn(),
      onopen: jest.fn(),
      onmessage: jest.fn(),
      onclose: jest.fn(),
      OPEN: 1
    }));

    //1000, 'Normal Closure'
    // Provide the static readyState constants expected on the WebSocket constructor
    MockWebSocket.onopen = jest.fn();
    MockWebSocket.CONNECTING = 0;
    MockWebSocket.OPEN = 1;
    MockWebSocket.CLOSING = 2;
    MockWebSocket.CLOSED = 3;

    (global as any).WebSocket = MockWebSocket; // remember to uncomment

    const webSocketManager = ({ 
      send: jest.fn(), 
      close: jest.fn(), 
      onopen: jest.fn(),
      sendQueuedMessages: jest.fn() 
    } as unknown) as EditorWebSocketManager;

    // return a stubbed WebSocket instance so the getter matches the expected WebSocket | null type
    const simpleMockWebSocket = {
      send: jest.fn(),
      close: jest.fn(),
      onopen: jest.fn(),
      // readyState: (WebSocket && typeof WebSocket !== 'undefined' ? (WebSocket as any).OPEN : 1),
      readyState: (WebSocket as any).OPEN ?? 1,
      OPEN: 1,
      binaryType: '',
      bufferedAmount: 0,
      extensions: '',
      onclose: null,
      onerror: null,
      onmessage: null,
      // onopen: mockonopen,
      // onopen: null,
      protocol: '',
      url: ''
    } as unknown as WebSocket;


    // A simple mock class, you can expand this as needed
    class MockWebSocketWithConstructor {
    // Define properties and methods that your application uses
      public onmessage: ((event: MessageEvent) => void) | null = null;
      public onopen: ((event: Event) => void) | null = null;
      public send: (data: string | ArrayBufferLike | Blob | ArrayBufferView) => void;
      public close: () => void;
      public socket: WebSocket | null = null;

        constructor(url: string, protocols?: string | string[]) {
          console.log(`MockWebSocket created for URL: ${url} : protocol: ${protocols}`);
          // You can add mock logic here
          this.send = jest.fn(); // Example using jest.fn() for tracking calls
          this.close = jest.fn();
          // assign the mock WebSocket instance directly
          this.socket = simpleMockWebSocket as unknown as WebSocket;
          // Automatically trigger onopen if needed for tests  
          setTimeout(() => {
            if (this.onopen) {
              this.onopen(new Event('open'));
            }
          }, 0);
        }
      }

      return {
        webSocketManager, 
        simpleMockWebSocket, 
        mockonopen, 
        MockWebSocket,
        MockWebSocketWithConstructor, 
        mockSend, 
      }
  }

  public handleSelectStart() {
    const handleSelectStart = jest.fn();
    return handleSelectStart;
  }

  public handleMouseUp() {
    const handleMouseUp = jest.fn();
    return handleMouseUp;
  }

    /**
   * Helper function to create a mock File object.
   * @param {string} name The name of the file.
   * @param {number} size The size of the file in bytes.
   * @param {string} type The MIME type of the file.
   */
  createMockFile = (name: string, size: number, type: string | undefined ) => {
    // Create a blob of data for the file
    const blob = new Blob(['mock file content'], { type });
    // Create the File object. The Date is needed as some components might access it.
    const file = new File([blob], name, {
      type,
      lastModified: Date.now(),
    });
    console.log('size', size);
    return file;
  };


  // createMockeFileReader() {
  //   // At the top of your test file
  //   const mockFileReader = jest.spyOn(global, 'FileReader' as any );

  //   // ... inside your test function, before the upload ...

  //   // Mock the FileReader implementation
  //   mockFileReader.mockImplementation(function () {
  //     onload = jest.fn(); // component will assign the actual handler here
  //   });
  // }



}