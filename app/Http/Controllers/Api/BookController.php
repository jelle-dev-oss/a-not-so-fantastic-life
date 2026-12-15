<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class BookController extends Controller
{
    // GET: Retrieve all books
    public function index()
    {
        $books = DB::table('books')->get();

        return response()->json([
            'message' => 'Books retrieved successfully!',
            'data' => $books
        ], 200);
    }

    // POST: Add a new book
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'isbn' => 'required|string|unique:books,isbn',
            'quantity' => 'required|integer|min:1',
        ]);

        $bookId = DB::table('books')->insertGetId([
            'title' => $validated['title'],
            'author' => $validated['author'],
            'isbn' => $validated['isbn'],
            'quantity' => $validated['quantity'],
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $book = DB::table('books')->where('id', $bookId)->first();

        return response()->json([
            'message' => 'Book added successfully!',
            'data' => $book
        ], 201);
    }

    // GET: Retrieve one specific book
    public function show($id)
    {
        $book = DB::table('books')->where('id', $id)->first();

        if (!$book) {
            return response()->json([
                'message' => 'Book not found!'
            ], 404);
        }

        return response()->json([
            'message' => 'Book retrieved successfully!',
            'data' => $book
        ], 200);
    } 

    // PUT/PATCH: Update an existing book
    public function update(Request $request, $id)
    {
        $book = DB::table('books')->where('id', $id)->first();

        if (!$book) {
            return response()->json([
                'message' => 'Book not found!'
            ], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'isbn' => 'required|string|unique:books,isbn,' . $id,
            'quantity' => 'required|integer|min:1',
        ]);

        DB::table('books')->where('id', $id)->update([
            'title' => $validated['title'],
            'author' => $validated['author'],
            'isbn' => $validated['isbn'],
            'quantity' => $validated['quantity'],
            'updated_at' => now(),
        ]);

        $updatedBook = DB::table('books')->where('id', $id)->first();

        return response()->json([
            'message' => 'Book updated successfully!',
            'data' => $updatedBook
        ], 200);
    }

    // DELETE: Remove an existing book
    public function destroy($id)
    {
        $book = DB::table('books')->where('id', $id)->first();

        if (!$book) {
            return response()->json([
                'message' => 'Book not found!'
            ], 404);
        }

        DB::table('books')->where('id', $id)->delete();

        return response()->json([
            'message' => 'Book deleted successfully!'
        ], 200);
    }


}
