import * as React from 'react';

import type { NonReadonlyKeys } from '../../../types';

import type {
  GridRowsProp,
  GridRowModesModel,
  GridColDef,
  GridEventListener,
  GridRowId,
  GridRowModel,
  GridSlotProps,
} from '@mui/x-data-grid';

import {
  GridToolbarContainer,
  DataGrid,
  GridActionsCellItem,
  GridRowModes,
  GridRowEditStopReasons
} from '@mui/x-data-grid';

import { randomId } from '@mui/x-data-grid-generator';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';


declare module '@mui/x-data-grid' {
  interface ToolbarPropsOverrides {
    setRows: (newRows: (oldRows: GridRowsProp) => GridRowsProp) => void;
    setRowModesModel: (
      newModel: (oldModel: GridRowModesModel) => GridRowModesModel,
    ) => void;
  }
}

function EditToolbar(props: GridSlotProps['toolbar']) {
  const { setRows, setRowModesModel } = props;

  const handleClick = () => {
    const id = randomId();
    setRows((oldRows) => [
      ...oldRows,
      { id, name: '', age: '', role: '', isNew: true },
    ]);
    setRowModesModel((oldModel) => ({
      ...oldModel,
      [id]: { mode: GridRowModes.Edit, fieldToFocus: 'name' },
    }));
  };

  return (
    <GridToolbarContainer>
      <Button color="primary" startIcon={<AddIcon />} onClick={handleClick}>
        Add record
      </Button>
    </GridToolbarContainer>
  );
}

function generateRowDataFromNode(imageNode: HTMLImageElement) {
    try {
        const stylePropertyKeyCollection = Array.from(imageNode.style)?.map(style => style);
        const rowData: {[key: string]: any} = {};
        const testKeys = stylePropertyKeyCollection;
        rowData['id'] = randomId();
    
        for( let i = 0; i < stylePropertyKeyCollection?.length; i++ ) {
            const propertyKey = testKeys[i];
            const _propertyKey = propertyKey as unknown as keyof typeof imageNode.style;
            rowData[propertyKey] = imageNode.style[_propertyKey];
            console.log('image-range-data nodeWithStyleToUpdate propertyKey, _propertyKey', propertyKey, _propertyKey, rowData)
        }
        return rowData;
    } catch (error) {
        console.log('Problem generating row data from node', error)
    }
}


export default function DataGridEditingComponent({nodeWithStyleToUpdate, handleUpdatedNode } : { nodeWithStyleToUpdate: HTMLImageElement, handleUpdatedNode: (result: {node: HTMLImageElement, updateNode: boolean}) => void}) {
    const initialRows: GridRowsProp = [ generateRowDataFromNode( nodeWithStyleToUpdate )! ];
    const [rows, setRows] = React.useState(initialRows);
    const [rowModesModel, setRowModesModel] = React.useState<GridRowModesModel>({});

    React.useEffect(() => { alert('shake tree on row update' )}, [ rows ])

    const handleRowEditStop: GridEventListener<'rowEditStop'> = (params, event) => {
        if (params.reason === GridRowEditStopReasons.rowFocusOut) {
            event.defaultMuiPrevented = true;
        }
    };

    const handleEditClick = (id: GridRowId) => () => {
        setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
    };

    const handleSaveClick = (id: GridRowId) => () => {
        setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
    };

    const handleDeleteClick = (id: GridRowId) => () => {
        setRows(rows.filter((row) => row.id !== id));
    };

    const handleCancelClick = (id: GridRowId) => () => {
        setRowModesModel({
        ...rowModesModel,
        [id]: { mode: GridRowModes.View, ignoreModifications: true },
        });

        const editedRow = rows.find((row) => row.id === id);
        if (editedRow!.isNew) {
        setRows(rows.filter((row) => row.id !== id));
        }
    };

    const processRowUpdate = (newRow: GridRowModel) => {
        alert('processRowUpdate')
        alert(JSON.stringify(newRow))

        const updatedRow = { ...newRow, isNew: false };
        setRows(rows.map((row) => (row.id === newRow.id ? updatedRow : row)));

        const stylePropertyKeyCollection = Array.from(nodeWithStyleToUpdate.style)?.map(style => style);
        const testKeys = stylePropertyKeyCollection;

        for( let i = 0; i < stylePropertyKeyCollection?.length; i++ ) {
            const propertyKey = testKeys[i];
            let _propertyKey = propertyKey as unknown as keyof NonReadonlyKeys<typeof nodeWithStyleToUpdate.style>;
            nodeWithStyleToUpdate.style[_propertyKey] = newRow[propertyKey];
        }

        console.log('image-range-data nodeWithStyleToUpdate propertyKey, _propertyKey @@@@@ nodeWithStyleToUpdate', nodeWithStyleToUpdate)

        const result = { node: nodeWithStyleToUpdate, updateNode: true };

        alert('handleUpdatedNode result')
        alert(JSON.stringify(result))

        handleUpdatedNode( result );

        return updatedRow;
  };

  const handleRowModesModelChange = (newRowModesModel: GridRowModesModel) => {
    setRowModesModel(newRowModesModel);
  };

//   const stylePropertyKeyCollection = Array.from(nodeWithStyleToUpdate.style)?.map(style => style);

  const stylePropertyKeys =  Array.from(nodeWithStyleToUpdate.style)?.map(style => {
    return {
        field: style,
        headerName: style, 
        width: 180, 
        editable: true
    }
  });

  const columns: GridColDef[] = [
    ...stylePropertyKeys,
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 100,
      cellClassName: 'actions',
      getActions: ({ id }) => {
        const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;

        if (isInEditMode) {
          return [
            <GridActionsCellItem
              icon={<SaveIcon />}
              label="Save"
              // sx={{
              //   color: 'primary.main',
              // }}
              onClick={handleSaveClick(id)}
            />,
            <GridActionsCellItem
              icon={<CancelIcon />}
              label="Cancel"
              className="textPrimary"
              onClick={handleCancelClick(id)}
              color="inherit"
            />,
          ];
        }

        return [
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Edit"
            className="textPrimary"
            onClick={handleEditClick(id)}
            color="inherit"
          />,
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={handleDeleteClick(id)}
            color="inherit"
          />,
        ];
      },
    },
  ];
  

//   const columns: GridColDef[] = [
//     { field: 'name', headerName: 'Name', width: 180, editable: true },
//     {
//       field: 'age',
//       headerName: 'Age',
//       type: 'number',
//       width: 80,
//       align: 'left',
//       headerAlign: 'left',
//       editable: true,
//     },
//     {
//       field: 'joinDate',
//       headerName: 'Join date',
//       type: 'date',
//       width: 180,
//       editable: true,
//     },
//     {
//       field: 'role',
//       headerName: 'Department',
//       width: 220,
//       editable: true,
//       type: 'singleSelect',
//       valueOptions: ['Market', 'Finance', 'Development'],
//     },
//     {
//       field: 'actions',
//       type: 'actions',
//       headerName: 'Actions',
//       width: 100,
//       cellClassName: 'actions',
//       getActions: ({ id }) => {
//         const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;

//         if (isInEditMode) {
//           return [
//             <GridActionsCellItem
//               icon={<SaveIcon />}
//               label="Save"
//               sx={{
//                 color: 'primary.main',
//               }}
//               onClick={handleSaveClick(id)}
//             />,
//             <GridActionsCellItem
//               icon={<CancelIcon />}
//               label="Cancel"
//               className="textPrimary"
//               onClick={handleCancelClick(id)}
//               color="inherit"
//             />,
//           ];
//         }

//         return [
//           <GridActionsCellItem
//             icon={<EditIcon />}
//             label="Edit"
//             className="textPrimary"
//             onClick={handleEditClick(id)}
//             color="inherit"
//           />,
//           <GridActionsCellItem
//             icon={<DeleteIcon />}
//             label="Delete"
//             onClick={handleDeleteClick(id)}
//             color="inherit"
//           />,
//         ];
//       },
//     },
//   ];

function handleImageAlignment(imageNode: HTMLImageElement, direction: string) {
    try {
    if ( !imageNode ) return;

        if ( direction === 'left' ) {
            imageNode.style['display'] = '';
            imageNode.style['marginRight'] = '';
            imageNode.style['marginLeft'] = '';
            imageNode.style['float'] = 'left';
        }

        if ( direction === 'right' ) {
            imageNode.style['display'] = '';
            imageNode.style['marginRight'] = '';
            imageNode.style['marginLeft'] = '';
            imageNode.style['float'] = 'right';
        }

        if ( direction === 'center' ) {
            imageNode.style['display'] = 'block';
            imageNode.style['marginRight'] = 'auto';
            imageNode.style['marginLeft'] = 'auto';
            imageNode.style['float'] = '';
        }
        
        let tempRowData = generateRowDataFromNode(imageNode) as unknown as GridRowsProp;

        if ( tempRowData ) {
          setRows( tempRowData );
        }

        const result = { node: imageNode, updateNode: true };

        handleUpdatedNode( result );

    } catch (error) {
        console.log('Problem setting image alignment with node data.', error)
    }
}

  return (
    <Box
      sx={{
        height: 500,
        width: '100%',
        '& .actions': {
          color: 'text.secondary',
        },
        '& .textPrimary': {
          color: 'text.primary',
        },
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        editMode="row"
        rowModesModel={rowModesModel}
        onRowModesModelChange={handleRowModesModelChange}
        onRowEditStop={handleRowEditStop}
        processRowUpdate={processRowUpdate}
        slots={{ toolbar: EditToolbar }}
        slotProps={{
          toolbar: { setRows, setRowModesModel },
        }}
      />

      <button onClick={() => handleImageAlignment(nodeWithStyleToUpdate, 'left')}>Left</button>
      <button onClick={() => handleImageAlignment(nodeWithStyleToUpdate, 'center')}>Center</button>
      <button onClick={() => handleImageAlignment(nodeWithStyleToUpdate, 'right')}>Right</button>
    </Box>
  );
}