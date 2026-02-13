import type { LinearProgressProps } from '@mui/material/LinearProgress';
import { useEffect, useState } from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import './style.css';

function LinearProgressBarWithLabelComponent(props: LinearProgressProps & { value: number }) {

    const [display, setDisplay] = useState(false);

    useEffect(() => {
        if ( props?.value && props?.value > 0 && props?.value && props?.value < 100 ) {
        setDisplay( true );
    }

    if ( props?.value === 100 ) {
        setTimeout(() => { setDisplay(false) }, 5000)
    }
    }, [props?.value]);
        
  return ( display 
        ? <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '0%', marginRight: '0%',  width: '100%' }}>
            <Box sx={{ width: '100%', mr: 1 }}>
                <LinearProgress variant="determinate" {...props} className='editor-linearBar'/>
            </Box>
            <Box sx={{ minWidth: 35 }} className={'linear-progress-bar-display-text'}>
                <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary' }}
                    className={'linear-progress-bar-display-text'}
                >{`${Math.round(props.value)}%`}
                </Typography>
            </Box>
         </Box>

        : <></>
  );
}

export default LinearProgressBarWithLabelComponent;