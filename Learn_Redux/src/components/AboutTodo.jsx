import { useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom'

const AboutTodo = (props) => {
    const todoData = useSelector(store => store.todo);
    return (
        <>
            <h3>My todo items</h3>
                            <div>
                    {
                        todoData?.map((todo) => {
                            return (
                                <div key={todo.id}>
                                    <div style={{ margin: '10px', padding: '5px', border: '2px solid black', borderRadius: '20px', display: 'inline-block', width: '140px', position: 'relative' }}>{todo.todoItem}</div>
                                </div>
                            )
                        })

                    }
                </div>
        </>
    )
}

export default AboutTodo;