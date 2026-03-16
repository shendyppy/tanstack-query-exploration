import apiClient from './client';

// ============ TYPES ============
export interface Post {
  id: number;
  title: string;
  body: string;
  author: string;
  createdAt: string;
  likes: number;
}

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar: string;
}

export interface Project {
  id: number;
  name: string;
  status: 'active' | 'completed' | 'pending';
  userId: number;
  progress: number;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

export interface Comment {
  id: number;
  postId: number;
  text: string;
  author: string;
}

// ============ POSTS ============
export const getPosts = async (): Promise<Post[]> => {
  const { data } = await apiClient.get('/posts');
  return data;
};

export const getPostById = async (id: number): Promise<Post> => {
  const { data } = await apiClient.get(`/posts/${id}`);
  return data;
};

export const createPost = async (post: Omit<Post, 'id'>): Promise<Post> => {
  const { data } = await apiClient.post('/posts', post);
  return data;
};

export const updatePost = async ({ id, ...post }: Partial<Post> & { id: number }): Promise<Post> => {
  const { data } = await apiClient.patch(`/posts/${id}`, post);
  return data;
};

export const deletePost = async (id: number): Promise<void> => {
  await apiClient.delete(`/posts/${id}`);
};

// ============ TODOS ============
export const getTodos = async (): Promise<Todo[]> => {
  const { data } = await apiClient.get('/todos');
  return data;
};

export const getTodoById = async (id: number): Promise<Todo> => {
  const { data } = await apiClient.get(`/todos/${id}`);
  return data;
};

export const createTodo = async (todo: Omit<Todo, 'id'>): Promise<Todo> => {
  const { data } = await apiClient.post('/todos', todo);
  return data;
};

export const updateTodo = async ({ id, ...todo }: Partial<Todo> & { id: number }): Promise<Todo> => {
  const { data } = await apiClient.patch(`/todos/${id}`, todo);
  return data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await apiClient.delete(`/todos/${id}`);
};

// ============ USERS ============
export const getUsers = async (): Promise<User[]> => {
  const { data } = await apiClient.get('/users');
  return data;
};

export const getUserById = async (id: number): Promise<User> => {
  const { data } = await apiClient.get(`/users/${id}`);
  return data;
};

// ============ PROJECTS ============
export const getProjects = async (): Promise<Project[]> => {
  const { data } = await apiClient.get('/projects');
  return data;
};

export const getProjectsByUserId = async (userId: number): Promise<Project[]> => {
  const { data } = await apiClient.get(`/projects?userId=${userId}`);
  return data;
};

// ============ PRODUCTS ============
export const getProducts = async (page: number = 1, limit: number = 5): Promise<Product[]> => {
  const { data } = await apiClient.get(`/products?_page=${page}&_per_page=${limit}`);
  return data;
};

export const getProductsInfinite = async (page: number = 1, limit: number = 6): Promise<{
  data: Product[];
  nextPage: number | null;
  totalPages: number;
}> => {
  const { data, headers } = await apiClient.get(`/products?_page=${page}&_per_page=${limit}`);
  const result = data;
  return {
    data: result.data ?? result,
    nextPage: result.next ?? (result.data && result.data.length === limit ? page + 1 : null),
    totalPages: result.pages ?? Math.ceil(25 / limit),
  };
};

export const getAllProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get('/products');
  return data;
};

// ============ COMMENTS ============
export const getComments = async (): Promise<Comment[]> => {
  const { data } = await apiClient.get('/comments');
  return data;
};

export const getCommentsByPostId = async (postId: number): Promise<Comment[]> => {
  const { data } = await apiClient.get(`/comments?postId=${postId}`);
  return data;
};

export const createComment = async (comment: Omit<Comment, 'id'>): Promise<Comment> => {
  const { data } = await apiClient.post('/comments', comment);
  return data;
};

// ============ SLOW FETCH (for demo purposes) ============
export const getPostsSlow = async (signal?: AbortSignal): Promise<Post[]> => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const { data } = await apiClient.get('/posts', { signal });
  return data;
};

export const getPostsWithError = async (): Promise<Post[]> => {
  // Simulate a random error for retry demo
  if (Math.random() > 0.3) {
    throw new Error('Random network error! (simulated for retry demo)');
  }
  const { data } = await apiClient.get('/posts');
  return data;
};
