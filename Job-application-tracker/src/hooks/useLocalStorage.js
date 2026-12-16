import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue :
        JSON.parse(saved)
    } catch (error) {
      console.error('Failed to load from localStorage', error)
      return initialValue
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Failed to save to localStorage`, error)
    }
  }, [key, value])

  return [value, setValue]

}

export default useLocalStorage