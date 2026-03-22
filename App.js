const parent = React.createElement("div",{id: "parent"}, [
    React.createElement("div", { id: "child"}, [
        React.createElement("h1", {}, "I am H1 TAG"),
        React.createElement("h2", {}, "I am H2 TAG"),
        ]),

        React.createElement("div", { id: "child2"}, [
        React.createElement("h1", {}, "I am H1 TAG"),
        React.createElement("h2", {}, "I am H2 TAG"),
        ]),
]);

console.log(parent);


    const root = ReactDOM.createRoot(document.getElementById("header"));

    root.render(parent);