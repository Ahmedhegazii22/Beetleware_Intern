# JavaScript Day 1 Cheatsheet

## 1. Primitives
- string
- number
- boolean
- null
- undefined
- symbol
- bigint

## 2. Type Coercion

### Implicit Coercion
- '5' + 1      → "51"   (string concatenation)
- '5' - 1      → 4      (numeric coercion)
- true + 1     → 2
- false + 1    → 1
- '10' * '2'   → 20

### Explicit Coercion
- Number('10')   → 10
- String(20)     → "20"
- Boolean(0)     → false
- Boolean('hi')  → true

### Notes
- `+` مع string → concatenation
- باقي العمليات الحسابية (`- * /`) → تحويل القيم لأرقام
- استخدم `===` بدل `==` لتجنب type coercion غير مرغوب

## 3. let / const / var

### var
- Scope: function
- Reassign: yes
- Hoisted: yes, value = undefined
- Avoid using if possible

### let
- Scope: block
- Reassign: yes
- Hoisted: yes, but in TDZ (can't access before definition)

### const
- Scope: block
- Reassign: no
- Hoisted: yes, but in TDZ (can't access before definition)
- Can modify objects/arrays inside

## 4. Hoisting
- var → accessible before declaration (undefined)
- let/const → ReferenceError if accessed before declaration
- Function declarations → fully hoisted (can call before definition)
- Function expressions / arrow functions → follow variable hoisting rules
