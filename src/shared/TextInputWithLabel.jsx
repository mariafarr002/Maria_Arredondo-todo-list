
function TextInputWithLabel ({
    elementId,
    labelText,
    onChange,
    ref,
    value,
    maxLength = 200,
    required = false,
}) {
  return (
    <>
      <label htmlFor={elementId}>{labelText}</label>
      <input
      type="text"
        id={elementId}
        ref={ref}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        required={required}
      />
    </>
  )
}

export default TextInputWithLabel