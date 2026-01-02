import AboutTodo from "./AboutTodo"

const About = (props) => {

    return (
        <>
            <h3>My About Comp</h3>
            <AboutTodo todo={props.todo}/>
        </>
    )
}

export default About;