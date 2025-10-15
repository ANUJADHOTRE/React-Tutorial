// const heading = React.createElement(
//     "h1", 
//     {id: "heading"}, 
//     "Hellow world to React");

const parent = React.createElement(
    "div", 
    {id: "parent"}, 
    React.createElement("div", {id: "child"}, React.createElement("h1",{id:"heading"}, "I am H1 tag")));
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);