import { createSlice, current } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: 'todo',
    initialState: [],
    reducers: {
        addTodo: (state, action) => {
            state.push(action.payload)
        },
        deleteTodo: (state, action) => {
            // done by you guys
        }
    }
});

console.log(todoSlice);
export default todoSlice.reducer;
export const { addTodo, deleteTodo } = todoSlice.actions;