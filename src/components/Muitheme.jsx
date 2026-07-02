import React,{useState} from 'react'
import {createTheme,ThemeProvider,CssBaseline,Switch,Box} from '@mui/material'


function Muitheme() {
  const[darkMode,setDarkMode]=useState(false)
  const theme=createTheme({
    palette:{
      mode:darkMode?'dark':'light'

    }
  })
  return(
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <Box textAlign='center' mt={5}>
        <Switch checked={darkMode} onChange={()=>setDarkMode(!darkMode)}/>
          <p>{darkMode? 'Dark Mode':'Light Mode'}</p>
      </Box>
    </ThemeProvider>
  )
}

export default Muitheme