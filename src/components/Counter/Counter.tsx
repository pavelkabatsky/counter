import s from "./counter.module.css";
import {Button} from "../Button/Button.tsx";
import type {SettingsType} from "../../App.tsx";


type CounterPropsType = {
    editMode: boolean
    incrementCounter: () => void
    resetCounter: () => void
    settings: SettingsType
}

export const Counter = (props: CounterPropsType) => {
    const {editMode, settings, incrementCounter, resetCounter} = props

    return (
        <div className={settings.currentValue >= settings.maxValue ? `${s.wrapper} ${s.error}` : `${s.wrapper}`}>
            <div className={s.counterInner}>

                {editMode && settings.isError
                    ? <span className={s.errorMessage}>incorrect values!</span>
                    : editMode
                        ? <span className={s.errorMessage}>set values and press SET</span>
                        : settings.currentValue}

            </div>
            <div className={s.buttons}>
                <Button disabled={settings.currentValue >= settings.maxValue || settings.isError || editMode} onClick={incrementCounter}
                        title={"inc"}></Button>
                <Button disabled={settings.startValue < 0 || settings.isError || editMode} onClick={resetCounter} title={"reset"}></Button>
            </div>
        </div>
    );
};