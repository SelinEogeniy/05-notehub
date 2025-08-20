import { useMemo, useState } from "react";
import css from "./App.module.css";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";

import { fetchNotes, FetchNotesResponse } from "../../services/noteService";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import SearchBox from "../SearchBox/SearchBox";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";

function App() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const perPage = 12;

  // по ТЗ: useDebounce саме в App, і воно йде в залежності useQuery
  const [debouncedSearch] = useDebounce(search, 500);

  const { data, isLoading, isError } = useQuery<FetchNotesResponse>({
    queryKey: ["notes", { page, perPage, search: debouncedSearch }],
    queryFn: () => fetchNotes({ page, perPage, search: debouncedSearch }),
    placeholderData: keepPreviousData, // v5
  });

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  const shouldShowList = useMemo(() => notes.length > 0, [notes]);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        {/* Search */}
        <SearchBox value={search} onChange={setSearch} />

        {/* Pagination (тільки якщо сторінок > 1) */}
        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}

        {/* Кнопка створення нотатки */}
        <button
          className={css.button}
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Create note +
        </button>
      </header>

      {/* Колекція нотатків під хедером */}
      {isLoading && <p>Loading...</p>}
      {isError && <p>Error loading notes</p>}
      {shouldShowList && <NoteList notes={notes} />}
      {!isLoading && !isError && !shouldShowList && <p>No notes found</p>}

      {/* Модалка з формою */}
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <NoteForm onClose={() => setIsModalOpen(false)} />
        </Modal>
      )}
    </div>
  );
}

export default App;
