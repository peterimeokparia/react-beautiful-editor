import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import './style.css';

export default function LinearProgressBarComponent({className}: {className: string}) {
  return (
    <Stack sx={{ height: '3%', width: '99%', color: 'grey.500' }} spacing={2} className={className}>
        <LinearProgress  className='editor-linearBar'/>
      {/* <LinearProgress color="secondary"  className='editor-linearBar'/> */}
      {/* <LinearProgress color="success" />
      <LinearProgress color="inherit" />
      <LinearProgress style={{color: 'blue'}} className='' /> */}
    </Stack>
  );
}