import {useEffect, useState} from "react";
import {Counter} from "./components/Counter/Counter.tsx";
import {Settings} from "./components/Settings/Settings.tsx";

export type SettingsType = {
    maxValue: number
    currentValue: number
    startValue: number
    isError : boolean

}

function App() {
    const [editMode, setEditMode] = useState<boolean>(false)
    const [settings, setSettings] = useState<SettingsType>({
        maxValue: 5,
        startValue: 0,
        currentValue: 0,
        isError : false

    })

    // Получение данных из LocalStorage
    useEffect(()=> {
        const inputValues = localStorage.getItem('inputValues')
        if (inputValues) {
            const inputValuesObj = JSON.parse(inputValues)
            setSettings({...settings,
                startValue: inputValuesObj.startValue,
                maxValue: inputValuesObj.maxValue,
                currentValue : inputValuesObj.startValue
            }
            )
        }
    },[])


    const incrementCounter = () => {
        const newValue =  settings.currentValue + 1
        setSettings({...settings, currentValue: newValue});
    }

    const resetCounter = () => {
        setSettings({...settings, startValue: settings.startValue, currentValue :settings.startValue});
    }

    const setMaxAndStartValues = (maxValue: number, startValue: number) => {
        setSettings({...settings, maxValue: maxValue, startValue: startValue, currentValue : startValue});
    }

    const setEditModeValue = (value : boolean) => {
        setEditMode(value);
    }

    const setError = (value: boolean) => {
        setSettings(({...settings, isError : value}))
    }

    return (
        <>
            <Counter
                editMode = {editMode}
                incrementCounter={incrementCounter}
                resetCounter={resetCounter}
                settings={settings}
            />

            <Settings
                setError = {setError}
                settings = {settings}
                setMaxAndStartValues={setMaxAndStartValues}
                setEditModeValue = {setEditModeValue}
            />
        </>


    )
}

export default App

