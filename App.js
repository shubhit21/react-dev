    
    
    const heading = React.createElement("div", {id:"parent"}, 
        [React.createElement("div", {id:"child1"}, 
            [React.createElement("h1", {}, "Hello World from h1"), React.createElement("h2", {}, "Hello World from h2")]),
        React.createElement("div", {id:"child2"}, 
            [React.createElement("h1", {}, "Hello World from h1"), React.createElement("h2", {}, "Hello World from h2")])
        ]);
    console.log(heading); //returns an object
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(heading); //takes the 'heading' object and converts it to h1 element and put it in the root element