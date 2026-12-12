import React from "react";
import "../../components/components.css";

function Loader({ message = "Loading..." }) {
    return (
        <div className="app-loader" role="status" aria-live="polite">
            <span className="app-loader-spinner" aria-hidden="true" />
            <span>{message}</span>
        </div>
    );
}

export default Loader;
