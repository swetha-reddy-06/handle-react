import React from "react";
function ButtonClick() {
function handleClick() {
alert("Button Clicked successfully!");
}
return (
<div>
<h2>ButtonClick event in React</h2>
<button onClick={handleClick}>
Click here
</button>
</div>
);
}
export default ButtonClick;