import React from "react";
import { useState } from "react";

export const UploadForm = ({onResult}) => {
    // first we will make the uplaod file part of the component

    const [file, setFile] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!file) return;

        const formData = new FormData();
        formData.append("file",file);

        try {const response = await fetch("http://localhost:8000/extract",
            {
                method: "Post",
                body: formData
            }
        );

        if(!response.ok){
            throw new Error("failed to fetch results, try again a bit later");
        }

        const responseData = await response.json();
        onResult(responseData.data);}
        catch(error){
            console.log(error);
        }
    }
    return (
        <>
            <form onSubmit = {handleSubmit}>
                <input
                    type = "file"
                    accept = "image/*"
                    onChange = {(e) => setFile(e.target.files[0])}
                />
                <button type = "submit">Upload</button>
            </form>
        </>
    )
}