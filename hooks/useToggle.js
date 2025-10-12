import { useState } from "react";

/**
 * @param {boolean} initialValue 
 * @returns {[any, function]}
 */

const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);
  const handleToggle = () => setValue(!value);
  return [value, handleToggle];
};

export default useToggle;