"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Book, BookFormValues } from "./types";
import { createBook, deleteBook, getBook, listBooks, updateBook } from "@/lib/books-repository";

export const bookKeys = {
  all: ["books"] as const,
  lists: () => [...bookKeys.all, "list"] as const,
  details: () => [...bookKeys.all, "detail"] as const,
  detail: (id: string) => [...bookKeys.details(), id] as const
};

export function useBooks() {
  return useQuery({
    queryKey: bookKeys.lists(),
    queryFn: listBooks,
    staleTime: 30_000
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: bookKeys.detail(id),
    queryFn: () => getBook(id),
    enabled: Boolean(id)
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBook,
    onSuccess: (created) => {
      queryClient.setQueryData<Book[]>(bookKeys.lists(), (books = []) => [created, ...books]);
      queryClient.setQueryData(bookKeys.detail(created.id), created);
    }
  });
}

export function useUpdateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<BookFormValues> }) =>
      updateBook(id, values),
    onMutate: async ({ id, values }) => {
      await queryClient.cancelQueries({ queryKey: bookKeys.all });

      const previousBooks = queryClient.getQueryData<Book[]>(bookKeys.lists());
      const previousBook = queryClient.getQueryData<Book>(bookKeys.detail(id));

      if (!values.coverFile) {
        queryClient.setQueryData<Book[]>(bookKeys.lists(), (books = []) =>
          books.map((book) => (book.id === id ? { ...book, ...values } : book))
        );
        queryClient.setQueryData<Book>(bookKeys.detail(id), (book) =>
          book ? { ...book, ...values } : book
        );
      }

      return { previousBooks, previousBook };
    },
    onError: (_error, variables, context) => {
      if (context?.previousBooks) {
        queryClient.setQueryData(bookKeys.lists(), context.previousBooks);
      }
      if (context?.previousBook) {
        queryClient.setQueryData(bookKeys.detail(variables.id), context.previousBook);
      }
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<Book[]>(bookKeys.lists(), (books = []) =>
        books.map((book) => (book.id === updated.id ? updated : book))
      );
      queryClient.setQueryData(bookKeys.detail(updated.id), updated);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: bookKeys.lists() });
    }
  });
}

export function useDeleteBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBook,
    onSuccess: (_result, deletedId) => {
      queryClient.setQueryData<Book[]>(bookKeys.lists(), (books = []) =>
        books.filter((book) => book.id !== deletedId)
      );
      queryClient.removeQueries({ queryKey: bookKeys.detail(deletedId) });
    }
  });
}
