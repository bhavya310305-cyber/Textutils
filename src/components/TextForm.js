import React, { useState } from 'react'

export default function TextForm(props) {
    const [text, setText] = useState('');
    const handleUpClick = () => {
        console.log("Uppercase button was clicked" + text);
        let newText = text.toUpperCase();
        setText(newText);
        props.showalert("Converted to Uppercase!", "success");
    }
    const handleLowClick = () => {
        let newt = text.toLowerCase();
        setText(newt);
        props.showalert("Converted to Lowercase!", "success");
    }
    const handleclearClick = () => {
        let newcl = '';
        setText(newcl);
        props.showalert("Text Cleared!", "success");
    }
    const handleCopyText = () => {
        var text = document.getElementById("mybox").value;
        navigator.clipboard.writeText(text);
        props.showalert("Copied to Clipboard!", "success");
    }
    const handleOnChange = (event) => {
        console.log("On Change")
        setText(event.target.value);
    }
    return (
        <>
            <div className="container" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                <h1>{props.heading}</h1>
                <div className="mb-3">
                    <textarea className="form-control" value={text} onChange={handleOnChange} style={{ backgroundColor: props.mode === 'dark' ? '#13466e' : 'white', color: props.mode === 'dark' ? 'white' : 'black' }} id="mybox" rows="8"></textarea>
                </div>
                <div>
                    <button disabled={text.length === 0} className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to uppercase</button>
                    <button disabled={text.length === 0} className="btn btn-primary mx-5 my-1" onClick={handleLowClick}>Convert to Lowercase</button>
                    <button disabled={text.length === 0} className="btn btn-primary mx-1 my-1" onClick={handleclearClick}>Clear Text</button>
                    <button disabled={text.length === 0} className="btn btn-primary mx-5 my-1" onClick={handleCopyText}>Copy Text</button>
                </div>
            </div>
            <div className="container my-4" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                <h1>Your Text Summary is given below</h1>
                <p>{text.split(" ").filter((element) => { return element.length !== 0 }).length} Words and {text.length} characters</p>
                <h1>Preview</h1>
                <p>{text.length > 0 ? text : "Write something in the above textbox to see it here"}</p>
            </div>
        </>
    )
}
