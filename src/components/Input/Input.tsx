import {type ChangeEvent} from "react";

type InputPropsType = {
    value: number
    changeValue: (value: number) => void
    className : string
}

export const Input = (props: InputPropsType) => {
    const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        props.changeValue(+e.currentTarget.value);
    }
    return (
        <input value={props.value}
               className={props.className}
               type="number"
               onChange={onChangeHandler}/>
    );
};