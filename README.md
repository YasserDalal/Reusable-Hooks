# reuse-hooks

![npm version](https://img.shields.io/npm/v/@yasser_dalal/test-package.svg)
![Downloads](https://img.shields.io/npm/dm/@yasser_dalal/test-package.svg)
![License](https://img.shields.io/npm/l/@yasser_dalal/test-package.svg)

**reuse-hooks** is a lightweight, React utility library in JavaScript by `@yasser_dalal`.  
It provides **reuseable hooks** to make React development faster and easier.

---

## Table of Contents

- [Installation](#installation)
- [Hooks](#hooks)
- [License](#license)

---

## Installation

Install the package using npm or yarn:

 ⚠️ This package has **react and react-dom** as peer dependencies. Make sure they are installed in your project.

```bash
npm i @yasser_dalal/test-package
# or
yarn add @yasser_dalal/test-package
```

---

## 🪝 Hooks 

### `usePersistentState`

Save a value to localStorage. If the value changes, the new value will be saved to localStorage. 

```js
import { usePersistentState } from '@yasser_dalal/test-package';

const [value, setValue] = usePersistentState('test', true) // { "test" : "true" }
```

### `useToggle`

Toggle a boolean value.

```js
import { useToggle } from '@yasser_dalal/test-package';

const [data, handleToggle] = useToggle(true); // true <=> false
```

## ⚖️ License

MIT License
