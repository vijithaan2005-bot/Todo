// import {configureStore} from '@reduxjs/toolkit'
// import counterReducer from './Slice/counterSlice'
// export const store=configureStore({
//     reducer:{
//         counter:counterReducer
//     }
// })

// import {configureStore} from '@reduxjs/toolkit'
// import todoReducer from './Slice/todoSlice'
// export const store=configureStore({
//     reducer:{
//         todo:todoReducer
//     }
// })

import {configureStore} from '@reduxjs/toolkit'
import blogreducer from './Slice/blogSlice'
import todoReducer from './Slice/todoSlice'

export const store=configureStore({
    reducer:{
        blog:blogreducer,
           todo:todoReducer
    }
})