import TodoList from "../features/Todos/TodoList/TodoList.jsx"
import TodoForm from "../features/Todos/TodoForm.jsx"
import { useEffect, useCallback, useReducer } from "react"
import SortBy from "../shared/SortBy.jsx"
import useDebounce from "../utils/useDebounce.js"
import FilterInput from "../shared/FilterInput.jsx"

import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from "../reducers/todoReducer.js"

import { useAuth } from "../contexts/AuthContext.jsx"
import { useSearchParams } from "react-router"
import StatusFilter from "../shared/StatusFilter.jsx"

function TodosPage() {
  const { token } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()

  const [state, dispatch] = useReducer(todoReducer, initialTodoState)

  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state

  const debouncedFilterTerm = useDebounce(filterTerm, 300)

  const handleFilterChange = (newTerm) => {
    dispatch({
      type: TODO_ACTIONS.SET_FILTER,
      payload: newTerm,
    })
  }

  const invalidateCache = useCallback(() => {
    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS,
    })
  }, [])

  // Get status filter from URL, default to 'all'
  const statusFilter = searchParams.get("status") || "all" // Add this line
  const pageParam = parseInt(searchParams.get("page") ?? "0", 10)
  const limitParam = parseInt(searchParams.get("limit") ?? "99", 10)
  const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 99

  useEffect(() => {
    async function fetchTodos() {
      dispatch({
        type: TODO_ACTIONS.FETCH_START,
      })

      try {
        const paramsObject = {
          sortBy,
          sortDirection,
          limit: 100,
        }
        if (debouncedFilterTerm) {
          paramsObject.find = debouncedFilterTerm
        }
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        })

        const response = await fetch(`/api/tasks?${params.toString()}`, {
          method: "GET",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        })

        if (response.status === 401) {
          throw new Error("unauthorized")
        }
        if (!response.ok) {
          throw new Error(`Could not load todos (${response.status})`)
        }
        const data = await response.json()

        dispatch({
          type: TODO_ACTIONS.FETCH_SUCCESS,
          payload: data.tasks || [],
        })
      } catch (error) {
        dispatch({
          type: TODO_ACTIONS.FETCH_ERROR,
          debouncedFilterTerm: debouncedFilterTerm,
          sortBy: sortBy,
          sortDirection: sortDirection,
          payload: `Error filtering/sorting todos: ${error.message}`,
          isFilterError: true,
        })
      }
    }
    if (token) {
      fetchTodos()
    }
  }, [token, sortBy, sortDirection, debouncedFilterTerm, page, limit])

  const handlePageChange = (nextPage) => {
    const safePage = Math.max(0, nextPage)
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set("page", String(safePage))
    nextParams.set("limit", String(limit))
    setSearchParams(nextParams)
  }

  async function addTodo(title) {
    const newTodo = { id: Date.now(), title, isCompleted: false }

    dispatch({
      type: TODO_ACTIONS.ADD_TODO_START,
      payload: newTodo,
    })

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-TOKEN": token },
        credentials: "include",
        body: JSON.stringify({ title, isCompleted: false }),
      })
      if (!response.ok) {
        throw new Error(`Could not add todo (${response.status})`)
      }
      const savedTodo = await response.json()

      dispatch({
        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
        payload: savedTodo,
        id: newTodo.id,
      })

      invalidateCache()
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_ERROR,
        payload: error.message,
        id: newTodo.id,
      })
    }
  }

  async function completeTodo(id) {
    const originalTodo = todoList.find((todo) => todo.id === id)

    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_START,
      payload: id,
    })

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "X-CSRF-TOKEN": token },
        credentials: "include",
        body: JSON.stringify({ isCompleted: true }),
      })
      if (!response.ok) {
        throw new Error(`Could not complete todo (${response.status})`)
      }

      invalidateCache()
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
        payload: error.message,
        id,
        originalTodo,
      })
    }
  }

  async function updateTodo(editedTodo) {
    const originalTodo = todoList.find((todo) => todo.id === editedTodo.id)
    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START,
      payload: editedTodo,
    })

    try {
      const response = await fetch(`/api/tasks/${editedTodo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "X-CSRF-TOKEN": token },
        credentials: "include",
        body: JSON.stringify({
          title: editedTodo.title,
          isCompleted: editedTodo.isCompleted,
        }),
      })
      if (!response.ok) {
        throw new Error(`Could not update todo (${response.status})`)
      }

      invalidateCache()
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR,
        payload: error.message,
        originalTodo,
      })
    }
  }

  return (
    <div>
      {error && (
        <div className="error-alert">
          <p>{error}</p>

          <button
            onClick={() =>
              dispatch({
                type: TODO_ACTIONS.CLEAR_ERROR,
              })
            }
          >
            Clear Error
          </button>
        </div>
      )}

      {filterError && (
        <div>
          <p>{filterError}</p>

          <button
            onClick={() =>
              dispatch({
                type: TODO_ACTIONS.CLEAR_ERROR,
              })
            }
          >
            Clear Filter Error
          </button>

          <button
            onClick={() =>
              dispatch({
                type: TODO_ACTIONS.RESET_FILTERS,
              })
            }
          >
            Reset Filters
          </button>
        </div>
      )}

      {isTodoListLoading && <p>Loading todos…</p>}

      <SortBy
        sortBy={sortBy}
        onSortByChange={(newSortBy) =>
          dispatch({
            type: TODO_ACTIONS.SET_SORT,
            payload: { sortBy: newSortBy, sortDirection },
          })
        }
        sortDirection={sortDirection}
        onSortDirectionChange={(newSortDirection) =>
          dispatch({
            type: TODO_ACTIONS.SET_SORT,
            payload: { sortDirection: newSortDirection, sortBy },
          })
        }
      />
      <StatusFilter />
      <FilterInput
        filterTerm={filterTerm}
        onFilterChange={handleFilterChange}
      />
      <TodoForm onAddTodo={addTodo} />

      <TodoList
        todoList={todoList}
        onCompleteTodo={completeTodo}
        onUpdateTodo={updateTodo}
        dataVersion={dataVersion}
        statusFilter={statusFilter} // Pass the status filter to TodoList
      />
      <div>
        <button
          type="button"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 0}
        >
          Previous
        </button>
        <span>Page {page + 1}</span>
        <button type="button" onClick={() => handlePageChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  )
}

export default TodosPage
