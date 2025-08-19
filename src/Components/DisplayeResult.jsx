import React from "react";

export const DisplayResult = ({details}) => {
    if (!details || Object.keys(details).length === 0) {
    return <p className="text-gray-500">No details available.</p>;
    } 
    return(
        <>
            <div>
                <table>
                    <thead>
                        <tr>
                            <th> Field </th>
                            <th> Value </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            Object.keys(details).
                            filter(
                                (key) => key !== "Raw"
                            ).
                            map(
                                (key) => (
                                    <tr key = {key}>
                                        <td>{key}</td>
                                        <td>
                                        {typeof details[key] === "object"
                                            ? JSON.stringify(details[key])
                                            : details[key]}
                                        </td>
                                    </tr>
                                )
                            )
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default DisplayResult;