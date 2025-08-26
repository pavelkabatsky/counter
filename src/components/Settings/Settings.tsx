import s from "./settings.module.css";
import {Button} from "../Button/Button.tsx";

import { useEffect, useState} from "react";
import type {SettingsType} from "../../App.tsx";
import {Input} from "../Input/Input.tsx";


type SettingsPropsType = {
    setMaxAndStartValues: (maxValue: number, startValue: number) => void;
    setEditModeValue: (value : boolean) => void
    settings: SettingsType
    setError : (value: boolean) => void
}

export const Settings = (props: SettingsPropsType) => {
    const {setMaxAndStartValues, setEditModeValue,setError,settings} = props

    const [maxValue, setMaxValue] = useState<number>(5);
    const [startValue, setStartValue] = useState<number>(0);
    const [maxValueError, setMaxValueError] = useState<boolean>(false);
    const [startValueError, setStartValueError] = useState<boolean>(false);

    // Получение данных из LocalStorage при монтировании компоненты
    useEffect(() => {
        const inputValues = localStorage.getItem('inputValues')
        if (inputValues) {
            const inputValuesObj = JSON.parse(inputValues)
            setMaxValue(inputValuesObj.maxValue)
            setStartValue(inputValuesObj.startValue)
        }
    }, []);

    // Проверки на ошибки в input
    useEffect(() => {
        // Проверяем ошибки для каждого поля отдельно
        const hasMaxValueError = maxValue <= startValue;
        const hasStartValueError = startValue < 0 || startValue >= maxValue;

        setMaxValueError(hasMaxValueError);
        setStartValueError(hasStartValueError);

        // Устанавливаем общую ошибку, если есть хотя бы одна ошибка
        setError(hasMaxValueError || hasStartValueError);
    }, [startValue, maxValue]);


    const setMaxValueHandler = (value : number) => {
        setEditModeValue(true)
        setMaxValue(value)
    }
    const setStartValueHandler = (value : number) => {
        setEditModeValue(true)
        setStartValue(value)
    }

    const saveDataToLocalStorage = () => {
        localStorage.setItem('inputValues', JSON.stringify({startValue, maxValue}))
    }

    const setMaxAndStartValuesHandler = () => {
        setMaxAndStartValues(maxValue, startValue)
        setEditModeValue(false)
        saveDataToLocalStorage()
    }

    return (
        <div className={s.wrapper}>
            <div className={s.settingsInner}>
                <div className={s.inputWrapper}>
                    <span>max value:</span>

                    <Input value={maxValue}
                           changeValue={setMaxValueHandler}
                           className={maxValueError ? s.inputError : ''}
                    />
                </div>

                <div className={s.inputWrapper}>
                    <span>start value:</span>

                    <Input value={startValue}
                           changeValue={setStartValueHandler}
                           className={startValueError ? s.inputError : ''}
                    />

                </div>

            </div>
            <div className={s.buttons}>
                <Button disabled={settings.isError}
                        onClick={setMaxAndStartValuesHandler}
                        title={"set"}></Button>

            </div>
        </div>
    );
};