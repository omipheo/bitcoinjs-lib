'use strict';
/**
 * Lazy evaluation helpers used by the payment builders to defer expensive
 * derivations (script compilation, hashing, address encoding) until a
 * caller actually reads the corresponding property.
 *
 * @packageDocumentation
 */
Object.defineProperty(exports, '__esModule', { value: true });
exports.prop = prop;
exports.value = value;
/**
 * Defines a lazy, self-replacing accessor property on `object`.
 *
 * The first read invokes `f` (with `this` bound to the owning object) and
 * caches the result by overwriting the accessor with a plain writable
 * data property. Subsequent reads are O(1) and do not call `f` again.
 *
 * Reassigning the property (`object.name = x`) also replaces the accessor
 * with a writable data property holding `x`, so callers can override the
 * lazy value without further evaluation.
 *
 * @param object - The object on which to define the property.
 * @param name - The property name to define.
 * @param f - A factory invoked at most once on first read; its return
 *   value becomes the cached property value.
 */
function prop(object, name, f) {
  Object.defineProperty(object, name, {
    configurable: true,
    enumerable: true,
    get() {
      const _value = f.call(this);
      this[name] = _value;
      return _value;
    },
    set(_value) {
      Object.defineProperty(this, name, {
        configurable: true,
        enumerable: true,
        value: _value,
        writable: true,
      });
    },
  });
}
/**
 * Wraps `f` in a memoizing thunk: the returned function calls `f` on its
 * first invocation, caches the result, and returns the cached value on
 * every subsequent call without re-invoking `f`.
 *
 * Note: caching uses `_value !== undefined` as the populated marker, so
 * an `f` that returns `undefined` will be re-invoked on every call.
 *
 * @typeParam T - The value type produced by `f`.
 * @param f - The factory to memoize.
 * @returns A nullary function that returns the cached value of `f()`.
 */
function value(f) {
  let _value;
  return () => {
    if (_value !== undefined) return _value;
    _value = f();
    return _value;
  };
}
