import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';


export default function DiscreteSlider({length,updatelength}) {
  const handlechange = (value)=>{
    updatelength(value);
  }
  return (
    <Box sx={{ width: 300 }}>
      <Slider
        aria-label="length"
        defaultValue={length}
        
        onChangeCommitted={handlechange}
        valueLabelDisplay="auto"
        shiftStep={30}
        step={10}
        marks
        min={1}
        max={20}
      />
    </Box>
  );
}