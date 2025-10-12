import React, { useEffect, useState } from "react";

/**
 * @param {string} key 
 * @param {any} initialValue
 * @returns {[any, function]}
 */

function getStorage(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log(error);
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.log(error);
  }
}

export default function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = getStorage(key);
    return stored !== null ? stored : initialValue;
  });

  useEffect(() => {
    setStorage(key, JSON.stringify(value));
  }, [value]);

  return [value, setValue];
}
