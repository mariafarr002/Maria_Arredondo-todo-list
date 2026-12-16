import { useRef, useState } from "react"
import TextInputWithLabel from "../../shared/TextInputWithLabel.jsx"
import { isValidTodoTitle } from "../../utils/todoValidation.js"

function TodoForm({ onAddTodo }) {
  const inputRef = useRef()

  const [workingTodoTitle, setWorkingTodoTitle] = useState("")

  const MAX_TITLE_LENGTH = 200

  const trimmedTitle = workingTodoTitle.trim()

  const handleAddTodo = (event) => {
    event.preventDefault()

    if (!isValidTodoTitle(trimmedTitle)) {
      return
    }

    if (trimmedTitle.length > MAX_TITLE_LENGTH) {
      return
    }

    onAddTodo(trimmedTitle)
    setWorkingTodoTitle("")
    inputRef.current?.focus()
  }

  return (
    <form onSubmit={handleAddTodo}>
      <TextInputWithLabel
        ref={inputRef}
        value={workingTodoTitle}
        onChange={(event) => setWorkingTodoTitle(event.target.value)}
        elementId="todoTitle"
        labelText="Todo"
        maxLength={MAX_TITLE_LENGTH}
        required
      />
      <button type="submit" disabled={!isValidTodoTitle(trimmedTitle)}>
        Add Todo
      </button>
    </form>
  )
}

export default TodoForm
