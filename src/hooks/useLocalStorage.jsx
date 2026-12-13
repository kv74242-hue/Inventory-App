import { useState, useEffect } from 'react'

function useLocalStorage(key, initialValue) {

    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key)
            return saved === null ? initialValue
                                  : JSON.parse(saved)
            } catch (error) {
            console.error('Failed to read LocalStorage', error)
            return initialValue
        }
    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value))
    }, [key, value])

    return [value, setValue]
}

export default useLocalStorage