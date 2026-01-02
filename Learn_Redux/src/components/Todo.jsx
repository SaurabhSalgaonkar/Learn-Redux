import { useSelector, useDispatch } from 'react-redux';
import { useOutletContext } from 'react-router-dom'
import { addTodo } from '../utils/todoSlice';

const Todo = () => {
    const dispatch = useDispatch();

    // const [ setTodoData ] = useOutletContext();
    const todoData = useSelector(store => store.todo);
    console.log(todoData);
    const handleAction = (formData) => {
        const todo = formData.get('todo');
        console.log(todo);
        dispatch(addTodo({
            id: Date.now(),
            todoItem: todo
        }))
        // setTodoData([
        //     ...todoData,
        //     {
        //         id: Date.now(),
        //         todoItem: todo
        //     }]);
    };

    console.log(todoData);

    const handleTodoDelete = (id) => {
        const filterTodoData = todoData.filter((todo) => todo.id !== id);
        // setTodoData(filterTodoData);
    }

    return (
        <>
            <h2>Todo Component</h2>

            <div>
                <form action={handleAction}>
                    <input name="todo" type="text" placeholder="enter todo item" />
                    <button style={{ marginLeft: '10px' }} type="submit">Add My Todo</button>
                </form>

                <div>
                    {
                        todoData.map((todo) => {
                            return (
                                <div key={todo.id}>
                                    <div style={{ margin: '10px', padding: '5px', border: '2px solid black', borderRadius: '20px', display: 'inline-block', width: '140px', position: 'relative' }}>{todo.todoItem}</div>
                                    <button onClick={() => handleTodoDelete(todo.id)}>Delete Todo</button>
                                </div>
                            )
                        })

                    }
                </div>
            </div>
        </>
    )
}

export default Todo;