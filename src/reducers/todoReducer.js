export const TODO_ACTIONS = {
  // Fetch operations
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
  
  // Add todo operations
  ADD_TODO_START: 'ADD_TODO_START',
  ADD_TODO_SUCCESS: 'ADD_TODO_SUCCESS',
  ADD_TODO_ERROR: 'ADD_TODO_ERROR',
  // ... continue for all operations
  
};

export const initialTodoState = {
  todoList: [],
  error: "",
  filterError: "",
  isTodoListLoading: true,
  sortBy: 'createdAt',
  sortDirection: 'asc',
  filterTerm: "",
  dataVersion: 0,
}

export function todoReducer(state, action) {
  switch (action.type) {
    // We'll add cases here
    
case TODO_ACTIONS.FETCH_START:
    return {
        ...state,
        isTodoListLoading: true,
        error: '',
        filterError: '',
    };

  case TODO_ACTIONS.FETCH_SUCCESS:
    return {
        ...state,
        setIsTodoListLoading : true,
        sortBy: 'createdAt',
        sortDirection: 'desc',
    };

    case TODO_ACTIONS.FETCH_ERROR:
        return {
            ...state,
            setTodoList: [],
            setError: '',
        }

    case TODO_ACTIONS.ADD_TODO_START:
        return {
            
        }
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
