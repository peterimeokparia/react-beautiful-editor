export default  class EditorStorage<T extends { id?: string }> {
    private editorData: T[];
    private reactContainer: React.Dispatch<React.SetStateAction<T[] | undefined>>;
    
    constructor( container: T[], reactContainer: React.Dispatch<React.SetStateAction<T[] | undefined>>){
      this.editorData = container;
      this.reactContainer = reactContainer;
    }

    private get data() {
        return this.editorData;
    }

    private set data( data: T[] ) {
        this.editorData = data;
    }

    getData() {
        const data = sessionStorage.getItem('tempDb');
        if ( data ) {
            
            const storedData = JSON.parse(data);

            this.data = storedData;
        }

        return this.data;
    }

    addData( data: any ) {
        this.editorData.splice(0, 0, data);
        sessionStorage.setItem('tempDb', JSON.stringify(this.editorData));
        this.reactContainer(this.editorData);
    }

    deleteData( dataToDelete: any ) {
       this.data = this.data?.filter(data => data?.id !== dataToDelete?.id );
    }

}