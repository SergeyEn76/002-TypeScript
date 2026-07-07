interface Book {
    id: number
    title: string
    description?: string
    authors: string
    favorite?: boolean
    fileCover?: string
    fileName?: string
    isbn: string
}

abstract class BooksRepository {
    //создание книги
    abstract createBook(book: Book): void

    //получение книги по ID
    abstract getBook(id: number): Book | null

    //получение всех книг
    abstract getBooks(): Book[]

    //обновление книги
    abstract updateBook(id: number, updatedBook: Book): void

    //удаление книги
    abstract deleteBook(id: number): void
}