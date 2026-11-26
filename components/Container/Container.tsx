import React from "react";
import css from "./Container.module.css"


type ContProps = {
    children:React.ReactNode;
    className?:string;
};

export default function Container({children, className=""}:ContProps){
    return(
        <div className={`${css.container} ${className}`}>
            {children}
        </div>
        );
}