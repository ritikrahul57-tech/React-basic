//          basic

function helloworld() {
            return <h1>Hello world</h1>
        }
        const {createRoot} = ReactDOM
        const root = createRoot(document.getElementById('root'))
        root.render(<helloworld/>)


        console.log("hello world")