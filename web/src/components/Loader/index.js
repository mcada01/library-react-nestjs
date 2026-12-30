import React from "react";

const Loader = ({ show }) => (
    <div id="overlay" className={show ? "show-spinner" : "hide-spinner"}>
        <div className="spinner-border text-primary" role="status">
            <span className="sr-only">Loading...</span>
        </div>
    </div>
);

export default Loader;
