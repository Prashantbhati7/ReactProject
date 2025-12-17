import {configureStore} from '@reduxjs/toolkit';
import TodoReducer  from '../features/todo/todoslice';

export const store = configureStore({
    reducer:TodoReducer
});